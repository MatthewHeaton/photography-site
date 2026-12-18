// 1. Mobile navigation: toggle a CSS class when the button is clicked.
const menuButton = document.querySelector('#menu-button');
const navigation = document.querySelector('#navigation');
menuButton.addEventListener('click', function () {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});
navigation.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// 2. Open Portfolio on mouse hover; retain native click and keyboard support.
const dropdown = document.querySelector('.portfolio-dropdown');
if (dropdown) {
  const hoverDevice = window.matchMedia('(hover: hover) and (pointer: fine)');
  dropdown.addEventListener('pointerenter', function (event) {
    if (hoverDevice.matches && event.pointerType === 'mouse') dropdown.open = true;
  });
  dropdown.addEventListener('pointerleave', function (event) {
    if (hoverDevice.matches && event.pointerType === 'mouse') dropdown.open = false;
  });
  // A mouse click while hovering should not immediately close the menu.
  dropdown.querySelector('summary').addEventListener('click', function (event) {
    if (hoverDevice.matches && event.detail > 0 && dropdown.matches(':hover')) {
      event.preventDefault();
      dropdown.open = true;
    }
  });
}
document.addEventListener('click', function (event) {
  if (dropdown && !dropdown.contains(event.target)) dropdown.open = false;
});
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && dropdown && dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
  }
});

// 3. Lightbox: copy the clicked image into a larger pop-up.
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxCaption = document.querySelector('#lightbox-caption');
document.querySelectorAll('.photo').forEach(function (button) {
  button.addEventListener('click', function () {
    const image = button.querySelector('img');
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.alt;
    lightbox.showModal();
  });
});
document.querySelector('#close-lightbox').addEventListener('click', function () {
  lightbox.close();
});
lightbox.addEventListener('click', function (event) {
  if (event.target === lightbox) lightbox.close();
});

// 4. Dark mode: remember the user's preferred theme.

const themeButton = document.querySelector('#theme-button');

function applyTheme(theme) {
    const isDark = theme === 'dark';

    document.body.classList.toggle('dark', isDark);

    themeButton.textContent = isDark ? '☀' : '☾';

    themeButton.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
}

// Load the previously selected theme.
const savedTheme = localStorage.getItem('photography-themes') || 'light';

applyTheme(savedTheme);

// Change and save the theme when clicked.
themeButton.addEventListener('click', function () {

    const isDark = document.body.classList.contains('dark');
    const newTheme = isDark ? 'light' : 'dark';

    localStorage.setItem('photography-theme', newTheme);

    applyTheme(newTheme);
});

// 5. Contact form: HTML validates required fields and email format.
// This is a demonstration. No message is transmitted or stored.
const form = document.querySelector('#contact-form');
if (form) form.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  document.querySelector('#form-status').textContent = 'Thanks, ' + name + '! Your demo form passed validation. No email was sent.';
});

// 6. Automatically display the current year in the footer.
document.querySelector('#year').textContent = new Date().getFullYear();
