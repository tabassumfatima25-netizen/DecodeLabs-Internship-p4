// ── Regex Inspectors ─────────────────────────────────────────────────────
const REGEX = {
  name:     /^[A-Za-z\s'-]{2,}$/,
  email:    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*\-]).{8,}$/,
};

// ── DOM refs ──────────────────────────────────────────────────────────────
const form          = document.getElementById('signup-form');
const firstName     = document.getElementById('first-name');
const lastName      = document.getElementById('last-name');
const email         = document.getElementById('email');
const password      = document.getElementById('password');
const confirmPw     = document.getElementById('confirm-password');
const termsCheck    = document.getElementById('terms');
const submitBtn     = document.getElementById('submit-btn');
const globalSuccess = document.getElementById('global-success');
const payloadBox    = document.getElementById('payload-box');
const strengthWrap  = document.getElementById('strength-wrap');
const strengthFill  = document.getElementById('strength-fill');
const strengthLabel = document.getElementById('strength-label');

// ── Utility: set field state ──────────────────────────────────────────────
function setError(input, msgId, text) {
  const span = document.getElementById(msgId);
  input.setAttribute('aria-invalid', 'true');
  input.classList.remove('valid');
  span.textContent = '⚠ ' + text;
  span.className = 'msg error';
}

function setSuccess(input, msgId, text = '') {
  const span = document.getElementById(msgId);
  input.removeAttribute('aria-invalid');
  input.classList.add('valid');
  span.textContent = text ? '✓ ' + text : '';
  span.className = 'msg success';
}

function clearState(input, msgId) {
  const span = document.getElementById(msgId);
  input.removeAttribute('aria-invalid');
  input.classList.remove('valid');
  span.textContent = '';
  span.className = 'msg';
}

// ── Individual validators ─────────────────────────────────────────────────
function validateFirstName() {
  const v = firstName.value.trim();
  if (!v)                  { setError(firstName, 'first-name-error', 'First name is required.'); return false; }
  if (!REGEX.name.test(v)) { setError(firstName, 'first-name-error', 'Only letters, spaces, hyphens or apostrophes.'); return false; }
  setSuccess(firstName, 'first-name-error');
  return true;
}

function validateLastName() {
  const v = lastName.value.trim();
  if (!v)                  { setError(lastName, 'last-name-error', 'Last name is required.'); return false; }
  if (!REGEX.name.test(v)) { setError(lastName, 'last-name-error', 'Only letters, spaces, hyphens or apostrophes.'); return false; }
  setSuccess(lastName, 'last-name-error');
  return true;
}

function validateEmail() {
  const v = email.value.trim();
  if (!v)                   { setError(email, 'email-error', 'Email address is required.'); return false; }
  if (!REGEX.email.test(v)) { setError(email, 'email-error', 'Enter a valid email (e.g. ali@example.com).'); return false; }
  setSuccess(email, 'email-error', 'Looks good!');
  return true;
}

function validatePassword() {
  const v = password.value;
  if (!v)                      { setError(password, 'password-error', 'Password is required.'); return false; }
  if (!REGEX.password.test(v)) { setError(password, 'password-error', 'Need uppercase, lowercase, number & symbol (min 8 chars).'); return false; }
  setSuccess(password, 'password-error', 'Strong password!');
  return true;
}

function validateConfirm() {
  const v = confirmPw.value;
  if (!v)                   { setError(confirmPw, 'confirm-error', 'Please confirm your password.'); return false; }
  if (v !== password.value) { setError(confirmPw, 'confirm-error', 'Passwords do not match.'); return false; }
  setSuccess(confirmPw, 'confirm-error', 'Passwords match!');
  return true;
}

function validateTerms() {
  const span = document.getElementById('terms-error');
  if (!termsCheck.checked) {
    span.textContent = '⚠ You must agree to continue.';
    span.className = 'msg error';
    return false;
  }
  span.textContent = '';
  span.className = 'msg';
  return true;
}

// ── Password strength meter ───────────────────────────────────────────────
function updateStrength(v) {
  if (!v) {
    strengthWrap.classList.remove('visible');
    return;
  }
  strengthWrap.classList.add('visible');

  let score = 0;
  if (v.length >= 8)               score++;
  if (v.length >= 12)              score++;
  if (/[A-Z]/.test(v))             score++;
  if (/[0-9]/.test(v))             score++;
  if (/[#?!@$%^&*\-]/.test(v))     score++;

  const levels = [
    { label: 'Very Weak', color: '#f85149', pct: '15%'  },
    { label: 'Weak',      color: '#ff7b72', pct: '30%'  },
    { label: 'Fair',      color: '#e3b341', pct: '55%'  },
    { label: 'Good',      color: '#79c0ff', pct: '75%'  },
    { label: 'Strong',    color: '#3fb950', pct: '100%' },
  ];

  const lvl = levels[Math.min(score, 4)];
  strengthFill.style.width      = lvl.pct;
  strengthFill.style.background = lvl.color;
  strengthLabel.textContent     = 'Strength: ' + lvl.label;
  strengthLabel.style.color     = lvl.color;
}

// ── Blur-time validation (polite live regions) ────────────────────────────
firstName.addEventListener('blur', validateFirstName);
lastName.addEventListener('blur',  validateLastName);
email.addEventListener('blur',     validateEmail);
password.addEventListener('blur',  validatePassword);
confirmPw.addEventListener('blur', validateConfirm);

// real-time strength only (not error spam on every keystroke)
password.addEventListener('input', () => {
  updateStrength(password.value);
  if (password.classList.contains('valid') || password.getAttribute('aria-invalid')) {
    validatePassword();
  }
});

confirmPw.addEventListener('input', () => {
  if (confirmPw.classList.contains('valid') || confirmPw.getAttribute('aria-invalid')) {
    validateConfirm();
  }
});

// ── Password toggle ───────────────────────────────────────────────────────
document.querySelectorAll('.pw-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const inp = document.getElementById(btn.dataset.target);
    inp.type = inp.type === 'password' ? 'text' : 'password';
    btn.setAttribute('aria-label',
      inp.type === 'password' ? 'Show password' : 'Hide password');
  });
});

// ── Form submit – event.preventDefault() shield ──────────────────────────
form.addEventListener('submit', function(event) {
  event.preventDefault(); // 🛡 page refresh rokta hai

  // Sab validators chalao
  const ok = [
    validateFirstName(),
    validateLastName(),
    validateEmail(),
    validatePassword(),
    validateConfirm(),
    validateTerms(),
  ].every(Boolean);

  if (!ok) {
    // Pehle invalid field par focus karo
    const first = form.querySelector('[aria-invalid="true"]');
    if (first) first.focus();
    return;
  }

  // ── Approved Payload: JSON mein package karo ──────────────────────────
  submitBtn.disabled = true;
  submitBtn.textContent = 'Creating account…';

  setTimeout(() => {
    const payload = {
      firstName:   firstName.value.trim(),
      lastName:    lastName.value.trim(),
      email:       email.value.trim().toLowerCase(),
      password:    '••••••••',
      terms:       termsCheck.checked,
      submittedAt: new Date().toISOString(),
    };

    globalSuccess.style.display = 'block';
    globalSuccess.innerHTML =
      '<strong>✓ Account created!</strong><br>' +
      'Welcome, ' + payload.firstName + '. Check your inbox for a verification email.';

    payloadBox.style.display = 'block';
    payloadBox.textContent   = '// Packaged JSON Payload\n' + JSON.stringify(payload, null, 2);

    submitBtn.textContent          = '✓ Account Created';
    submitBtn.style.background     = 'var(--success)';

    form.querySelectorAll('input').forEach(i => i.disabled = true);
    submitBtn.disabled = false;
  }, 900);
});