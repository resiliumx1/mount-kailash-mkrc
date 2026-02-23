(function () {
  'use strict';

  // ——— Nav: transparent → solid on scroll ———
  var nav = document.getElementById('nav');
  if (nav) {
    var isHomeHero = document.querySelector('.hero');
    function updateNav() {
      if (isHomeHero && window.scrollY < window.innerHeight * 0.5) {
        nav.classList.remove('nav--solid');
        nav.classList.add('nav--transparent');
      } else {
        nav.classList.add('nav--solid');
        nav.classList.remove('nav--transparent');
      }
    }
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  // ——— Mobile menu ———
  var toggle = document.querySelector('.nav__toggle');
  var drawer = document.getElementById('nav-drawer');
  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('nav--open');
      drawer.classList.toggle('nav__drawer--open', open);
      toggle.setAttribute('aria-expanded', open);
      drawer.setAttribute('aria-hidden', !open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('nav--open');
        drawer.classList.remove('nav__drawer--open');
        toggle.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  // ——— Search: route by property type ———
  var propertyType = document.getElementById('property-type');
  var searchBtn = document.getElementById('search-btn');
  if (propertyType && searchBtn) {
    searchBtn.addEventListener('click', function () {
      var value = (propertyType.value || '').trim();
      if (value && value.indexOf('#') !== -1) {
        var parts = value.split('#');
        window.location.href = parts[0] + (parts[1] ? '#' + parts[1] : '');
      } else if (value) {
        window.location.href = value;
      }
    });
  }

  // ——— Testimonials slider ———
  var slides = document.querySelectorAll('.testimonials__slide');
  var dots = document.querySelectorAll('.testimonials__dot');
  if (slides.length && dots.length) {
    var current = 0;
    function goTo(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, j) { s.classList.toggle('active', j === current); });
      dots.forEach(function (d, j) { d.classList.toggle('active', j === current); });
    }
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { goTo(i); });
    });
    setInterval(function () { goTo(current + 1); }, 6000);
  }

  // ——— Scroll reveal ———
  var reveals = document.querySelectorAll('.reveal');
  function reveal() {
    var vh = window.innerHeight;
    reveals.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.85) el.classList.add('revealed');
    });
  }
  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('load', reveal);
  reveal();
})();
