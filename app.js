// ═══════════════════════════════════════════════
//   CINEVAULT — AngularJS Movie Booking App
// ═══════════════════════════════════════════════

angular.module('movieBookingApp', [])

.controller('MainCtrl', ['$scope', function($scope) {

  // ── NAVIGATION ──────────────────────────────
  $scope.page = 'home';
  $scope.goTo = function(p) { $scope.page = p; };

  // ── FILTER STATE ────────────────────────────
  $scope.searchQuery  = '';
  $scope.genreFilter  = '';

  // ── MOVIES DATA ─────────────────────────────
  $scope.movies = [
    {
      id: 1, title: 'Galactic Drift',
      genre: 'Sci-Fi', duration: '2h 18m', rating: '8.4', price: 250,
      icon: '🚀', color: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)',
      desc: 'A lone astronaut drifts through a wormhole into a parallel universe where Earth never existed.'
    },
    {
      id: 2, title: 'Phantom Circuit',
      genre: 'Action', duration: '2h 05m', rating: '7.9', price: 220,
      icon: '⚡', color: 'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)',
      desc: 'Elite hackers race against time to stop a rogue AI from taking over global infrastructure.'
    },
    {
      id: 3, title: 'The Last Sonata',
      genre: 'Drama', duration: '1h 52m', rating: '9.1', price: 200,
      icon: '🎻', color: 'linear-gradient(135deg,#1a0a0a,#3d1515,#6b2020)',
      desc: 'A dying composer attempts to finish his masterpiece while reconciling with his estranged daughter.'
    },
    {
      id: 4, title: 'Hollow Manor',
      genre: 'Horror', duration: '1h 44m', rating: '7.5', price: 190,
      icon: '👁️', color: 'linear-gradient(135deg,#0a0a0a,#1a0f2e,#0f0a1a)',
      desc: 'Six strangers are trapped inside a Victorian mansion that feeds on their deepest fears.'
    },
    {
      id: 5, title: 'Café Monsoon',
      genre: 'Comedy', duration: '1h 58m', rating: '8.0', price: 180,
      icon: '☕', color: 'linear-gradient(135deg,#1a1000,#3d2800,#6b4400)',
      desc: 'A chaotic day at a Mumbai café where every customer hides a hilariously absurd secret.'
    },
    {
      id: 6, title: 'Iron Tide',
      genre: 'Action', duration: '2h 30m', rating: '8.2', price: 240,
      icon: '🔥', color: 'linear-gradient(135deg,#1a0500,#3d1000,#6b2500)',
      desc: 'A disgraced naval commander must retake a stolen warship before it reaches enemy waters.'
    },
    {
      id: 7, title: 'Neon Eden',
      genre: 'Sci-Fi', duration: '2h 12m', rating: '8.7', price: 260,
      icon: '🌆', color: 'linear-gradient(135deg,#001a1a,#003d3d,#006b6b)',
      desc: 'In a rain-soaked cyberpunk city, a memory detective uncovers her own erased past.'
    },
    {
      id: 8, title: 'Broken Compass',
      genre: 'Drama', duration: '2h 01m', rating: '7.6', price: 195,
      icon: '🧭', color: 'linear-gradient(135deg,#0a1a0a,#1a3d1a,#2a5a2a)',
      desc: 'A war journalist returns home only to find the family he protected has been shattered by secrets.'
    }
  ];

  // ── BOOKING STATE ───────────────────────────
  $scope.selectedMovie = null;
  $scope.bookingDone   = false;
  $scope.confirmedBooking = {};
  $scope.formError = '';

  $scope.dates = (function() {
    var days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    var today = new Date();
    var result = [];
    for (var i = 0; i < 5; i++) {
      var d = new Date(today);
      d.setDate(today.getDate() + i);
      result.push(days[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()]);
    }
    return result;
  })();

  $scope.showtimes = ['10:00 AM', '1:30 PM', '4:00 PM', '7:00 PM', '9:45 PM'];

  // ── SEAT GRID ────────────────────────────────
  $scope.allSeats = (function() {
    var rows = ['A','B','C','D','E','F'];
    var seats = [];
    rows.forEach(function(r) {
      for (var i = 1; i <= 8; i++) seats.push(r + i);
    });
    return seats;
  })();

  // Pre-booked seats for realism
  var preBooked = ['A2','A3','B5','B6','C1','C7','D4','D5','E2','E8','F3','F6'];

  $scope.isBooked = function(s) { return preBooked.indexOf(s) !== -1; };
  $scope.isSeatSelected = function(s) { return $scope.booking.seats.indexOf(s) !== -1; };

  $scope.toggleSeat = function(s) {
    if ($scope.isBooked(s)) return;
    var idx = $scope.booking.seats.indexOf(s);
    if (idx === -1) {
      if ($scope.booking.seats.length >= 8) { $scope.formError = 'You can select a maximum of 8 seats.'; return; }
      $scope.booking.seats.push(s);
    } else {
      $scope.booking.seats.splice(idx, 1);
    }
    $scope.formError = '';
  };

  // ── RESET BOOKING FORM ──────────────────────
  function resetBooking() {
    $scope.booking = {
      date:  $scope.dates[0],
      time:  $scope.showtimes[2],
      seats: [],
      name:  '',
      phone: ''
    };
    $scope.formError = '';
  }

  // ── SELECT A MOVIE ──────────────────────────
  $scope.selectMovie = function(m) {
    $scope.selectedMovie = m;
    resetBooking();
    $scope.goTo('booking');
  };

  // ── CONFIRM BOOKING ─────────────────────────
  $scope.confirmBooking = function() {
    var b = $scope.booking;

    if (!b.date)              { $scope.formError = 'Please select a date.';       return; }
    if (!b.time)              { $scope.formError = 'Please select a showtime.';   return; }
    if (b.seats.length === 0) { $scope.formError = 'Please select at least one seat.'; return; }
    if (!b.name.trim())       { $scope.formError = 'Please enter your name.';     return; }
    if (!b.phone.trim())      { $scope.formError = 'Please enter your phone number.'; return; }
    if (!/^[+\d\s]{7,15}$/.test(b.phone.trim())) {
      $scope.formError = 'Please enter a valid phone number.'; return;
    }

    $scope.formError = '';

    // Generate random booking ID
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var id = 'CV-';
    for (var i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];

    // Generate barcode bars
    $scope.barcodeBars = [];
    for (var j = 0; j < 40; j++) {
      $scope.barcodeBars.push(Math.random() > 0.5 ? 3 : 2);
    }

    $scope.confirmedBooking = {
      movie:  $scope.selectedMovie,
      name:   b.name,
      date:   b.date,
      time:   b.time,
      seats:  angular.copy(b.seats).sort(),
      total:  b.seats.length * $scope.selectedMovie.price,
      id:     id
    };

    $scope.bookingDone = true;
    $scope.goTo('confirm');
  };

  // ── NEW BOOKING ─────────────────────────────
  $scope.newBooking = function() {
    $scope.selectedMovie  = null;
    $scope.bookingDone    = false;
    $scope.confirmedBooking = {};
    resetBooking();
    $scope.goTo('home');
  };

  // ── INIT ────────────────────────────────────
  resetBooking();

}]);
