const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));
const tabs = document.querySelectorAll('[role="tab"]');
const panels = document.querySelectorAll('[role="tabpanel"]');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((item) => { item.classList.remove('is-selected'); item.setAttribute('aria-selected', 'false'); });
  panels.forEach((panel) => { panel.hidden = true; });
  tab.classList.add('is-selected'); tab.setAttribute('aria-selected', 'true');
  document.getElementById(tab.getAttribute('aria-controls')).hidden = false;
}));
