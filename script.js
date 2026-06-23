/**
 * Portfolio - Ryendra Wahyu Dhewanata Iswanto
 * Script for animations, navigation, lightbox, and interactivity
 */

(function () {
  'use strict';

  // ===== PRELOADER =====
  function initPreloader() {
    var preloader = document.getElementById('preloader');
    if (!preloader) return;

    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('hidden');
      }, 800);
    });

    // Fallback: hide preloader after 4s even if load event doesn't fire
    setTimeout(function () {
      preloader.classList.add('hidden');
    }, 4000);
  }

  // ===== CURSOR GLOW =====
  function initCursorGlow() {
    var glow = document.getElementById('cursorGlow');
    if (!glow) return;

    // Only on desktop
    var isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) {
      glow.style.display = 'none';
      return;
    }

    var mouseX = 0;
    var mouseY = 0;
    var glowX = 0;
    var glowY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateGlow() {
      // Smooth lerp
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + 'px';
      glow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    }

    animateGlow();
  }

  // ===== NAVBAR =====
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');

    if (!navbar) return;

    // Scroll effect
    var lastScroll = 0;
    window.addEventListener('scroll', function () {
      var currentScroll = window.pageYOffset;

      if (currentScroll > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    });

    // Mobile toggle
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', function () {
        var isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', String(!isExpanded));
      });

      // Close menu on link click
      var links = navLinks.querySelectorAll('a');
      for (var i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function () {
          navToggle.classList.remove('active');
          navLinks.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      }
    }

    // Active link on scroll
    var sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function () {
      var scrollPos = window.pageYOffset + 120;

      for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var sectionTop = section.offsetTop;
        var sectionHeight = section.offsetHeight;
        var sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          var navAnchors = navLinks.querySelectorAll('a');
          for (var j = 0; j < navAnchors.length; j++) {
            navAnchors[j].classList.remove('active');
            if (navAnchors[j].getAttribute('href') === '#' + sectionId) {
              navAnchors[j].classList.add('active');
            }
          }
        }
      }
    });
  }

  // ===== SCROLL REVEAL =====
  function initScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');

    if (!reveals.length) return;

    function checkReveal() {
      var windowHeight = window.innerHeight;
      var triggerPoint = windowHeight * 0.85;

      for (var i = 0; i < reveals.length; i++) {
        var element = reveals[i];
        var elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerPoint) {
          element.classList.add('active');
        }
      }
    }

    // Initial check
    checkReveal();

    // On scroll
    var scrollTimeout;
    window.addEventListener('scroll', function () {
      if (scrollTimeout) {
        cancelAnimationFrame(scrollTimeout);
      }
      scrollTimeout = requestAnimationFrame(checkReveal);
    });
  }

  // ===== LIGHTBOX =====
  function initLightbox() {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxClose = document.getElementById('lightboxClose');

    if (!lightbox || !lightboxImg) return;

    // Gallery image lightbox
    var galleryItems = document.querySelectorAll('[data-lightbox]');
    for (var i = 0; i < galleryItems.length; i++) {
      galleryItems[i].addEventListener('click', function () {
        var img = this.querySelector('img');
        if (img) {
          lightboxImg.setAttribute('src', img.getAttribute('src'));
          lightboxImg.setAttribute('alt', img.getAttribute('alt'));
          lightbox.classList.add('active');
          lightbox.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
      });
    }

    // Certificate image lightbox
    var certLightboxItems = document.querySelectorAll('[data-lightbox-cert]');
    for (var j = 0; j < certLightboxItems.length; j++) {
      certLightboxItems[j].addEventListener('click', function () {
        var card = this.closest('.cert-card');
        if (card) {
          var img = card.querySelector('.cert-image img');
          if (img) {
            lightboxImg.setAttribute('src', img.getAttribute('src'));
            lightboxImg.setAttribute('alt', img.getAttribute('alt'));
            lightbox.classList.add('active');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
          }
        }
      });
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    // Close on background click
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close button
    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // ===== BACK TO TOP =====
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== SMOOTH ANCHOR SCROLL =====
  function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < anchors.length; i++) {
      anchors[i].addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId && targetId.length > 1) {
          var target = document.querySelector(targetId);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    }
  }

  // ===== COUNTER ANIMATION =====
  function initCounterAnimation() {
    var counters = document.querySelectorAll('.stat-number');
    var hasAnimated = {};

    function animateCounter(el, index) {
      var text = el.textContent || '';
      // Extract the number part
      var match = text.match(/(\d+)/);
      if (!match) return;

      var target = parseInt(match[1], 10);
      var suffix = text.replace(match[1], '').trim();
      var duration = 1500;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);

        // Ease out quad
        var easedProgress = 1 - (1 - progress) * (1 - progress);
        var current = Math.floor(easedProgress * target);

        el.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix;
        }
      }

      requestAnimationFrame(step);
    }

    function checkCounters() {
      for (var i = 0; i < counters.length; i++) {
        if (hasAnimated[i]) continue;

        var rect = counters[i].getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          hasAnimated[i] = true;
          animateCounter(counters[i], i);
        }
      }
    }

    window.addEventListener('scroll', checkCounters);
    checkCounters();
  }

  // ===== PARALLAX EFFECT ON HERO =====
  function initParallax() {
    var heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    var isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    window.addEventListener('scroll', function () {
      var scrolled = window.pageYOffset;
      var heroHeight = document.querySelector('.hero').offsetHeight;

      if (scrolled < heroHeight) {
        heroBg.style.transform = 'translateY(' + scrolled * 0.3 + 'px)';
      }
    });
  }

  // ===== TILT EFFECT ON GALLERY ITEMS =====
  function initTiltEffect() {
    var isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    var items = document.querySelectorAll('.gallery-item');

    for (var i = 0; i < items.length; i++) {
      (function (item) {
        item.addEventListener('mousemove', function (e) {
          var rect = item.getBoundingClientRect();
          var x = e.clientX - rect.left;
          var y = e.clientY - rect.top;
          var centerX = rect.width / 2;
          var centerY = rect.height / 2;
          var rotateX = ((y - centerY) / centerY) * -5;
          var rotateY = ((x - centerX) / centerX) * 5;

          item.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';
        });

        item.addEventListener('mouseleave', function () {
          item.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        });
      })(items[i]);
    }
  }

  // ===== TYPING EFFECT FOR HERO BADGE =====
  function initTypingEffect() {
    var badge = document.querySelector('.hero-badge');
    if (!badge) return;

    var texts = ['Terbuka untuk kolaborasi', 'Fotografer & Videografer', 'Surabaya, Indonesia'];
    var currentIndex = 0;

    // Get the text node (second child, after the dot span)
    function updateBadgeText(newText) {
      // Find or create the text node after the dot span
      var dotSpan = badge.querySelector('.dot');
      if (!dotSpan) return;

      // Remove existing text nodes
      var childNodes = badge.childNodes;
      for (var i = childNodes.length - 1; i >= 0; i--) {
        if (childNodes[i].nodeType === Node.TEXT_NODE) {
          badge.removeChild(childNodes[i]);
        }
      }

      // Add new text
      var textNode = document.createTextNode('\n          ' + newText + '\n        ');
      badge.appendChild(textNode);
    }

    setInterval(function () {
      currentIndex = (currentIndex + 1) % texts.length;

      badge.style.opacity = '0';
      badge.style.transform = 'translateY(-5px)';

      setTimeout(function () {
        updateBadgeText(texts[currentIndex]);
        badge.style.opacity = '1';
        badge.style.transform = 'translateY(0)';
      }, 300);
    }, 3500);

    badge.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  }

  // ===== INITIALIZE ALL =====
  function init() {
    initPreloader();
    initCursorGlow();
    initNavbar();
    initScrollReveal();
    initLightbox();
    initBackToTop();
    initSmoothScroll();
    initCounterAnimation();
    initParallax();
    initTiltEffect();
    initTypingEffect();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
