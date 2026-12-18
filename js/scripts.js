/*!
    * Start Bootstrap - Freelancer v6.0.0 (https://startbootstrap.com/themes/freelancer)
    * Copyright 2013-2020 Start Bootstrap
    * Licensed under MIT (https://github.com/BlackrockDigital/startbootstrap-freelancer/blob/master/LICENSE)
    */
    (function($) {
    "use strict"; // Start of use strict

    // Smooth scrolling using jQuery easing
    $('a.js-scroll-trigger[href*="#"]:not([href="#"])').click(function() {
      if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
        var target = $(this.hash);
        target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
        if (target.length) {
          $('html, body').animate({
            scrollTop: (target.offset().top - 71)
          }, 1000, "easeInOutExpo");
          return false;
        }
      }
    });
  
    // Scroll to top button appear
    $(document).scroll(function() {
      var scrollDistance = $(this).scrollTop();
      if (scrollDistance > 100) {
        $('.scroll-to-top').fadeIn();
      } else {
        $('.scroll-to-top').fadeOut();
      }
    });
  
    // Closes responsive menu when a scroll trigger link is clicked
    $('.js-scroll-trigger').click(function() {
      $('.navbar-collapse').collapse('hide');
    });
  
    // Activate scrollspy to add active class to navbar items on scroll
    $('body').scrollspy({
      target: '#mainNav',
      offset: 80
    });
  
    // Collapse Navbar
    var navbarCollapse = function() {
      if ($("#mainNav").offset().top > 100) {
        $("#mainNav").addClass("navbar-shrink");
      } else {
        $("#mainNav").removeClass("navbar-shrink");
      }
    };
    // Collapse now if page is not at top
    navbarCollapse();
    // Collapse the navbar when page is scrolled
    $(window).scroll(navbarCollapse);
  
    // Floating label headings for the contact form
    $(function() {
      $("body").on("input propertychange", ".floating-label-form-group", function(e) {
        $(this).toggleClass("floating-label-form-group-with-value", !!$(e.target).val());
      }).on("focus", ".floating-label-form-group", function() {
        $(this).addClass("floating-label-form-group-with-focus");
      }).on("blur", ".floating-label-form-group", function() {
        $(this).removeClass("floating-label-form-group-with-focus");
      });
    });
  
  })(jQuery); // End of use strict
  
  (function() {
    var themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) {
      return;
    }

  var STORAGE_KEY = 'portfolio-theme-preference-v2';
    var themeIcon = themeToggle.querySelector('i');
    var systemPreference = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    var hasStoredPreference = false;

    var getStoredTheme = function() {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        return null;
      }
    };

    var setStoredTheme = function(theme) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
        hasStoredPreference = true;
      } catch (error) {
        // localStorage no disponible, omitir persistencia
      }
    };

    var updateToggleIcon = function(theme) {
      if (!themeIcon) {
        return;
      }
      themeIcon.classList.remove('fa-moon', 'fa-sun');
      themeIcon.classList.add(theme === 'dark' ? 'fa-sun' : 'fa-moon');
    };

    var applyTheme = function(theme) {
      document.body.setAttribute('data-theme', theme);
      themeToggle.setAttribute('aria-pressed', theme === 'dark');
      updateToggleIcon(theme);
      var event;
      try {
        event = new CustomEvent('themeChange', { detail: theme });
      } catch (error) {
        event = document.createEvent('CustomEvent');
        event.initCustomEvent('themeChange', false, false, theme);
      }
      document.dispatchEvent(event);
    };

    var storedTheme = getStoredTheme();
    if (storedTheme) {
      hasStoredPreference = true;
    }
    var initialTheme = storedTheme || 'light';
    applyTheme(initialTheme);

    themeToggle.addEventListener('click', function() {
      var currentTheme = document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      setStoredTheme(nextTheme);
    });

    var syncSystemPreference = function(event) {
      if (hasStoredPreference) {
        return;
      }
      var prefersDark = event.matches ? 'dark' : 'light';
      applyTheme(prefersDark);
    };

    if (systemPreference) {
      if (typeof systemPreference.addEventListener === 'function') {
        systemPreference.addEventListener('change', syncSystemPreference);
      } else if (typeof systemPreference.addListener === 'function') {
        systemPreference.addListener(syncSystemPreference);
      }
    }
  })();

  (function() {
    var animation = document.getElementById('skillsAnimation');
    if (!animation) { return; }

    var motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    var section = document.getElementById('skills');
    var anvil = animation.parentElement;
    var entrance = null;
    var entranceShown = false;
    var visible = false;
    animation.muted = true;

    var syncPlayback = function() {
      if (visible && !document.hidden && !motionPreference.matches) {
        var playback = animation.play();
        if (playback) { playback.catch(function() {}); }
      } else {
        animation.pause();
      }
    };

    var cancelEntrance = function() {
      if (entrance) { entrance.cancel(); entrance = null; }
      anvil.classList.remove('is-entering');
    };
    var showEntrance = function() {
      if (entranceShown || motionPreference.matches || !anvil.animate) { return; }
      entranceShown = true;
      var sectionBounds = section.getBoundingClientRect();
      var bounds = anvil.getBoundingClientRect();
      var size = Math.min(280, sectionBounds.width * 0.55);
      var scale = size / bounds.width;
      var x = sectionBounds.left + sectionBounds.width / 2 - (bounds.left + bounds.width / 2);
      var y = sectionBounds.top + sectionBounds.height / 2 - (bounds.top + bounds.height / 2);
      var centered = 'translate(' + x + 'px, ' + y + 'px) scale(' + scale + ')';
      anvil.classList.add('is-entering');
      animation.currentTime = 0;
      entrance = anvil.animate([
        { transform: centered, opacity: 0, offset: 0 },
        { transform: centered, opacity: 1, offset: 0.15 },
        { transform: centered, opacity: 1, offset: 0.45 },
        { transform: 'translate(0, 0) scale(1)', opacity: 1, offset: 1 }
      ], { duration: 3200, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      entrance.onfinish = cancelEntrance;
    };
    document.addEventListener('visibilitychange', syncPlayback);
    window.addEventListener('resize', cancelEntrance);
    motionPreference.addEventListener('change', function() {
      cancelEntrance();
      syncPlayback();
    });
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        visible = entries[0].isIntersecting;
        if (visible) { showEntrance(); }
        syncPlayback();
      }, { threshold: 0.5 });
      // Observe the fixed layout slot, so the moving video cannot retrigger itself.
      observer.observe(section.querySelector('.tools-heading'));
      var sectionObserver = new IntersectionObserver(function(entries) {
        if (!entries[0].isIntersecting) {
          cancelEntrance();
          entranceShown = false;
        }
      });
      sectionObserver.observe(section);
    } else {
      visible = true;
    }
    syncPlayback();
  })();

  (function() {
    var contactForm = document.getElementById('contactForm');
    if (!contactForm) {
      return;
    }

    var alertBox = document.getElementById('contactAlert');
    var submitButton = contactForm.querySelector('button[type="submit"]');
    var privacyCheck = document.getElementById('privacyCheck');
    var updateConsentValidity = function() {
      privacyCheck.setCustomValidity(privacyCheck.checked ? '' : 'Debes aceptar que te contacten para enviar el mensaje.');
    };
    privacyCheck.addEventListener('change', updateConsentValidity);
    updateConsentValidity();
    var endpoint = 'https://formsubmit.co/ajax/GabrielChul@Outlook.com';
    var servicesSummary = document.getElementById('servicesSummary');
    var serviceOptions = contactForm.querySelectorAll('#servicesModal input[type="checkbox"]');

    var updateServicesSummary = function() {
      var selected = Array.prototype.filter.call(serviceOptions, function(option) {
        return option.checked;
      }).map(function(option) { return option.value; });
      servicesSummary.textContent = selected.length ? selected.join(', ') : 'Agrega los servicios que necesitas';
      document.getElementById('servicesCount').textContent = selected.length;
      document.getElementById('servicesCount').setAttribute('aria-label', selected.length + ' servicios seleccionados');
    };

    Array.prototype.forEach.call(serviceOptions, function(option) {
      option.addEventListener('change', updateServicesSummary);
    });
    var paymentMenu = document.getElementById('paymentMenu');
    var paymentOptions = contactForm.querySelectorAll('input[name="modalidad_de_pago"]');
    Array.prototype.forEach.call(paymentOptions, function(option) {
      option.addEventListener('invalid', function() { paymentMenu.open = true; });
      option.addEventListener('change', function() {
        document.getElementById('paymentSummary').textContent = contactForm.querySelector('label[for="' + option.id + '"]').textContent;
        paymentMenu.open = false;
        $('#servicesModal').modal('show');
      });
    });

    var showAlert = function(message, type) {
      if (!alertBox) {
        return;
      }
      alertBox.textContent = message;
      alertBox.classList.remove('success', 'error', 'is-visible');
      alertBox.classList.add(type === 'success' ? 'success' : 'error', 'is-visible');
    };

    contactForm.addEventListener('submit', function(event) {
      event.preventDefault();

      updateConsentValidity();
      if (!contactForm.reportValidity()) {
        return;
      }

      if (!submitButton) {
        return;
      }

      var defaultLabel = submitButton.textContent;
      if (window.location.protocol === 'file:') {
        showAlert('FormSubmit solo funciona cuando la página se sirve por HTTP/HTTPS. Sube el sitio a GitHub Pages o utiliza un servidor local (por ejemplo, Live Server).', 'error');
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = 'Enviando…';

      if (alertBox) {
        alertBox.classList.remove('success', 'error', 'is-visible');
        alertBox.textContent = '';
      }

      var formData = new FormData(contactForm);

      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      }).then(function(response) {
        if (!response.ok) {
          throw new Error('Error en la respuesta de FormSubmit');
        }
        return response.json();
      }).then(function() {
        contactForm.reset();
        updateConsentValidity();
        updateServicesSummary();
        document.getElementById('paymentSummary').textContent = 'Selecciona una opción';
        submitButton.textContent = 'Enviado ✔';
        showAlert('¡Gracias! Tu mensaje se envió correctamente. Revisaré lo que me compartiste.', 'success');
      }).catch(function() {
        showAlert('No se pudo enviar el formulario. Intenta nuevamente o escríbeme a GabrielChul@Outlook.com.', 'error');
        submitButton.textContent = defaultLabel;
      }).finally(function() {
        setTimeout(function() {
          submitButton.disabled = false;
          submitButton.textContent = defaultLabel;
        }, 1800);
      });
    });
  })();
