const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
  }));
}
const progress = document.getElementById('progress');
function updateProgress(){
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const value = total > 0 ? (window.scrollY / total) * 100 : 0;
  if (progress) progress.style.width = `${value}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress();
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
const copyButton = document.getElementById('copyLink');
const copyStatus = document.getElementById('copyStatus');
if (copyButton && copyStatus) copyButton.addEventListener('click', async () => {
  const link = 'https://yongjiarxin.github.io/';
  try { await navigator.clipboard.writeText(link); copyStatus.textContent = 'Portfolio link copied.'; }
  catch { copyStatus.textContent = link; }
});
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav a')];
const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
}), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => activeObserver.observe(section));
