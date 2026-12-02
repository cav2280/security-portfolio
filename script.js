'use strict';
document.querySelectorAll('button[aria-controls]').forEach(button => {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
    button.textContent = open ? '근거 보기' : '근거 닫기';
  });
});
