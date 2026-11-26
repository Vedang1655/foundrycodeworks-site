(function () {
        // Header state
        var header = document.getElementById('siteHeader');
        function onScroll() { header.classList.toggle('scrolled', window.scrollY > 24); }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Mobile menu
        var menuBtn = document.getElementById('menuBtn');
        var navLinks = document.getElementById('navLinks');
        menuBtn.addEventListener('click', function () {
          var open = navLinks.classList.toggle('open');
          menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        navLinks.addEventListener('click', function (e) {
          if (e.target.closest('a')) {
            navLinks.classList.remove('open');
            menuBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Marquee: duplicate track content for a seamless loop
        var track = document.getElementById('marqueeTrack');
        track.innerHTML += track.innerHTML;

        // Reveal on scroll
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var items = document.querySelectorAll('.rv');
        if (reduceMotion || !('IntersectionObserver' in window)) {
          items.forEach(function (el) { el.classList.add('in'); });
        } else {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
            });
          }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
          items.forEach(function (el) { io.observe(el); });
        }

        // Year
        document.getElementById('year').textContent = new Date().getFullYear();

        // Project form -> composed brief
        var form = document.getElementById('projectForm');
        var done = document.getElementById('formDone');
        var briefBox = document.getElementById('briefBox');

        function setInvalid(id, bad) {
          document.getElementById(id).classList.toggle('invalid', bad);
          return !bad;
        }
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var name = document.getElementById('inName').value.trim();
          var email = document.getElementById('inEmail').value.trim();
          var type = document.getElementById('inType').value;
          var msg = document.getElementById('inMsg').value.trim();
          var ok = true;
          ok = setInvalid('fName', name.length < 2) && ok;
          ok = setInvalid('fEmail', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) && ok;
          ok = setInvalid('fMsg', msg.length < 10) && ok;
          if (!ok) {
            var firstBad = form.querySelector('.field.invalid input, .field.invalid textarea');
            if (firstBad) firstBad.focus();
            return;
          }
          briefBox.textContent =
            'New project enquiry — Foundry Codeworks\n' +
            '--------------------------------------\n' +
            'Name:  ' + name + '\n' +
            'Email: ' + email + '\n' +
            'Need:  ' + type + '\n\n' +
            msg;
          document.getElementById('mailBrief').href =
            'mailto:hello@foundrycodeworks.com' +
            '?subject=' + encodeURIComponent('New project enquiry — ' + type + ' (' + name + ')') +
            '&body=' + encodeURIComponent(briefBox.textContent);
          form.style.display = 'none';
          done.classList.add('show');
          done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        });
        ['inName', 'inEmail', 'inMsg'].forEach(function (id) {
          document.getElementById(id).addEventListener('input', function () {
            this.closest('.field').classList.remove('invalid');
          });
        });

        document.getElementById('copyBrief').addEventListener('click', function () {
          var btn = this;
          var text = briefBox.textContent;
          function copied() {
            btn.textContent = 'Copied ✓';
            setTimeout(function () { btn.textContent = 'Copy brief'; }, 2200);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(copied, function () { fallback(); });
          } else { fallback(); }
          function fallback() {
            var ta = document.createElement('textarea');
            ta.value = text; document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); copied(); } catch (err) { btn.textContent = 'Select the text above to copy'; }
            document.body.removeChild(ta);
          }
        });
        document.getElementById('editBrief').addEventListener('click', function () {
          done.classList.remove('show');
          form.style.display = '';
          document.getElementById('inName').focus();
        });
      })();
