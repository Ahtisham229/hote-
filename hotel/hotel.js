// ===== Theme Switcher (Method A: inline styles) =====
const lightBtn = document.getElementById('lightBtn');
const darkBtn = document.getElementById('darkBtn');

lightBtn.addEventListener('click', () => {
  // remove dark theme class
  document.body.classList.remove('dark-theme');
});

darkBtn.addEventListener('click', () => {
  // add dark theme class
  document.body.classList.add('dark-theme');
});

// ===== Specials Section Toggle =====
const specialBtn = document.getElementById('specialBtn');
const specialDesc = document.getElementById('specialDesc');

specialBtn.addEventListener('click', () => {
  if (specialDesc.style.display === 'block') {
    specialDesc.style.display = 'none';
    specialBtn.textContent = 'Show Special';
  } else {
    specialDesc.style.display = 'block';
    specialBtn.textContent = 'Hide Special';
  }
});

// ===== Email Validation =====
const form = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const errorMsg = document.getElementById('errorMsg');

form.addEventListener('submit', (e) => {
  const emailVal = emailInput.value.trim();
  if (!emailVal.includes('@')) {
    e.preventDefault(); // stop form submission
    emailInput.classList.add('invalid');
    errorMsg.textContent = 'Please enter a valid email.';
  }
});

emailInput.addEventListener('input', () => {
  if (emailInput.classList.contains('invalid')) {
    emailInput.classList.remove('invalid');
    errorMsg.textContent = '';
  }
});
