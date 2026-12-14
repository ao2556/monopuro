window.onload = function () {
  const spinner = document.getElementById("loading");
  setTimeout(function () {
    spinner.classList.add("loaded");
  }, 1000); // 1秒後に非表示
};


const hamburgerButton = document.querySelector('.hamburger-menu');
const menu = document.querySelector('.globale_menu');

hamburgerButton.addEventListener('click', () => {
  const isExpanded =
    hamburgerButton.getAttribute('aria-expanded') === 'true';

  hamburgerButton.setAttribute(
    'aria-expanded',
    !isExpanded
  );

  menu.classList.toggle('is-active');
});

