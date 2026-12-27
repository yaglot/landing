// The waitlist form on the home page and at the end of each blog article.
// The Apps Script address and consent version also live in contact.html and visit.js:
// change all three together (see DESIGN.md).
(function () {
    // When the page opened: robots send within 3 seconds, people almost never do
    const startedAt = Date.now();
    // Handle waitlist form submission
    const waitlistForm = document.getElementById('waitlist-form-main') || document.getElementById('waitlist-form-article');
    // 'ready' tells the small script beside the form that this one has loaded, and stops it running twice
    if (waitlistForm && !waitlistForm.dataset.ready) {
      waitlistForm.dataset.ready = 'true';
      waitlistForm.querySelector('input[type="email"]').addEventListener('input', function () {
        this.removeAttribute('aria-invalid');
        document.getElementById('waitlist-error').hidden = true;
      });
      waitlistForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const btn = waitlistForm.querySelector('.btn-notify');
        // While sending the button is aria-disabled (it keeps focus), so further presses do nothing
        if (!btn || btn.getAttribute('aria-disabled') === 'true') return;

        // Check the email before sending and show a warning if it's missing or wrong
        const emailInput = waitlistForm.querySelector('input[type="email"]');
        const email = (emailInput.value || '').trim();
        // Over 50 characters, spaces included, is almost always a slip (founder decision, 26 December 2026)
        const problem = !email ? 'Enter your email address.'
          : email.length > 50 ? 'This email address looks too long. Check if it\'s correct.'
          : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? 'Enter a valid email address.' : '';
        const errorBox = document.getElementById('waitlist-error');
        // Hide any earlier failure message first, so it never shows beside a new warning
        const failBox = document.getElementById('waitlist-fail');
        failBox.hidden = true;
        failBox.textContent = '';
        if (problem) {
          errorBox.textContent = problem;
          errorBox.hidden = false;
          emailInput.setAttribute('aria-invalid', 'true');
          // Moving focus to the box reads its warning once (through aria-describedby).
          // If the cursor is already there, leave and come back so it is read again
          if (document.activeElement === emailInput) emailInput.blur();
          emailInput.focus();
          return;
        }
        errorBox.hidden = true;
        emailInput.removeAttribute('aria-invalid');

        // Show 'Sending…' on the button and tell screen readers
        const statusBox = document.getElementById('waitlist-status');
        // Keep the button's width so the email box does not jump while 'Sending…' shows
        btn.style.minWidth = btn.offsetWidth + 'px';
        btn.setAttribute('aria-disabled', 'true');
        btn.textContent = 'Sending…';
        statusBox.textContent = 'Sending…';

        // Which kind of device the visitor signed up on (sent as 'device')
        function deviceType() {
          var ua = navigator.userAgent || '';
          var shortSide = Math.min(screen.width, screen.height);
          var isTablet = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
          if (isTablet) return 'tablet';
          if (/Mobi|iPhone|iPod/i.test(ua) || (window.matchMedia('(pointer: coarse)').matches && shortSide < 600)) return 'phone';
          return 'computer';
        }

        // Where the visitor came from, worked out when they sign up (nothing is stored on their device)
        function referrerName() {
          var params = new URLSearchParams(location.search);
          if (params.get('utm_source')) return params.get('utm_source').toLowerCase();
          // The source carried in the 'Join the waitlist' link from another of our pages (see visit.js)
          var carried = (params.get('src') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30);
          if (carried) return carried;
          var ua = navigator.userAgent || '';
          var apps = [
            [/LinkedInApp/i, 'linkedin'], [/Instagram/i, 'instagram'], [/Barcelona/i, 'threads'],
            [/MessengerForiOS|Orca-Android/i, 'messenger'], [/FBAN|FBAV|FB_IAB/i, 'facebook'],
            [/TwitterAndroid|Twitter for/i, 'x'], [/musical_ly|BytedanceWebview|TikTok/i, 'tiktok'],
            [/Snapchat/i, 'snapchat'], [/Pinterest/i, 'pinterest'], [/ Line\//i, 'line'],
            [/MicroMessenger/i, 'wechat'], [/Telegram/i, 'telegram'], [/YouTube/i, 'youtube']
          ];
          for (var i = 0; i < apps.length; i++) if (apps[i][0].test(ua)) return apps[i][1];
          if (!document.referrer) return 'direct';
          var host;
          try { host = new URL(document.referrer).hostname.replace(/^(www|m|l|lm|mobile)\./, ''); } catch (e) { return 'other'; }
          if (host === location.hostname.replace(/^www\./, '')) return 'internal';
          var sites = [
            [/(^|\.)linkedin\.com$|^lnkd\.in$/, 'linkedin'], [/(^|\.)instagram\.com$/, 'instagram'],
            [/(^|\.)threads\.(net|com)$/, 'threads'], [/(^|\.)facebook\.com$|^fb\.me$/, 'facebook'],
            [/(^|\.)messenger\.com$/, 'messenger'], [/^(t\.co|x\.com|twitter\.com)$/, 'x'],
            [/(^|\.)youtube\.com$|^youtu\.be$/, 'youtube'], [/(^|\.)tiktok\.com$/, 'tiktok'],
            [/(^|\.)reddit\.com$/, 'reddit'], [/(^|\.)pinterest\./, 'pinterest'],
            [/(^|\.)google\./, 'google'], [/(^|\.)bing\.com$/, 'bing'], [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
            [/(^|\.)yahoo\./, 'yahoo'], [/(^|\.)line\.me$/, 'line'], [/(^|\.)whatsapp\.com$/, 'whatsapp']
          ];
          for (var j = 0; j < sites.length; j++) if (sites[j][0].test(host)) return sites[j][1];
          // Any other site: just its name, for example github.com → github, bbc.co.uk → bbc
          var parts = host.split('.');
          if (parts.length > 2 && /^(co|com|org|net|gov|ac|edu)$/.test(parts[parts.length - 2]) && parts[parts.length - 1].length === 2) parts.pop();
          return parts.length > 1 ? parts[parts.length - 2] : host;
        }

        // The page the visitor was reading on this site just before (for example /mission), so the
        // sheet shows which page led to the sign-up: '/ from /mission'. Nothing is stored on the device
        function fromPage() {
          try {
            if (!document.referrer) return '';
            var r = new URL(document.referrer);
            return (r.hostname === location.hostname && r.pathname !== location.pathname) ? ' from ' + r.pathname : '';
          } catch (e) { return ''; }
        }

        // Details sent with each sign-up (no personal data beyond the email)
        var details = new URLSearchParams({
          email: email,
          device: deviceType(),
          referrer: referrerName(),
          language: navigator.language || '',
          region: (Intl.DateTimeFormat().resolvedOptions().timeZone) || '',
          page: location.pathname + fromPage(),
          consent: 'privacy-26.16'
        });

        // POST to Google Apps Script. Only an answer saying the email was saved counts as success;
        // a network failure, any other answer or no answer within 15 seconds counts as a failed send
        const controller = window.AbortController ? new AbortController() : null;
        let timer;
        const timeout = new Promise(function(resolve, reject) {
          timer = setTimeout(function() {
            if (controller) controller.abort();
            reject(new Error('timeout'));
          }, 15000);
        });
        // Robots fill the hidden box: send nothing and quietly show 'You're in!'
        const trap = waitlistForm.querySelector('input[name="website"]');
        const trapFilled = !!(trap && trap.value !== '');
        // A person who is that quick (autofill) keeps seeing 'Sending…' until 3 seconds have passed, then it sends as normal
        const wait = Math.max(0, 3000 - (Date.now() - startedAt));
        const send = new Promise(function(resolve) { setTimeout(resolve, wait); }).then(function() {
          if (trapFilled) return;
          return fetch('https://script.google.com/macros/s/AKfycbxpdgMwzmGheJ5_FYKvUatwxpVBFXUQw73wv3AthCnG-nVErawYSsOxXh8_ges5jt53fw/exec', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: details.toString(),
          signal: controller ? controller.signal : undefined
          }).then(function(res) { return res.json(); }).then(function(reply) {
            if (!reply || !(reply.ok === true || reply.result === 'success')) throw new Error('not saved');
          });
        });
        // Show the result after about one second at the earliest, so 'Sending…' does not flash
        const atLeastOneSecond = new Promise(function(resolve) { setTimeout(resolve, 1000); });

        // Wait for both, even when the send fails at once
        const sent = Promise.race([send, timeout]).then(function() { return true; }, function() { return false; });
        Promise.all([sent, atLeastOneSecond]).then(function(results) {
          clearTimeout(timer);
          statusBox.textContent = '';
          if (!results[0]) return showFailure();
          waitlistForm.innerHTML = `
            <div class="waitlist-thanks">
              <h3 tabindex="-1">You're in!</h3>
              <p>We'll let you know as soon as we're ready.</p>
            </div>
          `;
          // Move focus to the heading so screen readers read the thank-you once
          waitlistForm.querySelector('h3').focus();
        });

        // Nothing reached us: keep the form and the email, let them try again and say what to do
        function showFailure() {
          btn.removeAttribute('aria-disabled');
          btn.textContent = 'Join the waitlist';
          btn.style.minWidth = '';
          failBox.innerHTML = (navigator.onLine === false ? 'You seem to be offline. Check your connection and try again.' : 'Something went wrong. Try again or email us at&nbsp;<a href="mailto:hello@yaglot.com">hello@yaglot.com</a>.');
          failBox.hidden = false;
          // Bring the message into view if it is below the screen, without sliding under reduced motion
          const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          failBox.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
        }
      });
    }
})();
