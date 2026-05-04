// toggle hamburger menu
function toggleMenu() {
  var links = document.getElementById('nav-links');
  if (links) {
    links.classList.toggle('open');
  }
}

// highlight active nav link
window.addEventListener('load', function() {
  var links = document.querySelectorAll('nav ul a');
  var current = window.location.pathname.split('/').pop();
  links.forEach(function(link) {
    var href = link.getAttribute('href');
    if (href === current) {
      link.style.background = '#800020';
    }
  });
});

// ---- login modal ----

function openLogin() {
  var overlay = document.getElementById('login-overlay');
  if (overlay) {
    overlay.style.display = 'flex';
  }
}

function closeLogin() {
  var overlay = document.getElementById('login-overlay');
  if (overlay) {
    overlay.style.display = 'none';
  }
  // clear fields
  var emailEl = document.getElementById('login-email');
  var passEl  = document.getElementById('login-password');
  var errEl   = document.getElementById('login-error');
  if (emailEl) emailEl.value = '';
  if (passEl)  passEl.value  = '';
  if (errEl)   errEl.textContent = '';
}

function doLogin() {
  var email    = document.getElementById('login-email').value.trim();
  var password = document.getElementById('login-password').value.trim();
  var errEl    = document.getElementById('login-error');

  // basic validation
  if (!email || !password) {
    errEl.textContent = 'Please enter both email and password.';
    return;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errEl.textContent = 'Please enter a valid email address.';
    return;
  }

  if (password.length < 4) {
    errEl.textContent = 'Password seems too short.';
    return;
  }

  // all good — show success
  errEl.textContent = '';
  closeLogin();
  alert('Login Successful! Welcome, ' + email);
}

// close modal when clicking outside the box
window.addEventListener('click', function(e) {
  var overlay = document.getElementById('login-overlay');
  if (overlay && e.target === overlay) {
    closeLogin();
  }
});
