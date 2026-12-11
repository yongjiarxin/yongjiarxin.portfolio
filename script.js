const menuButton=document.getElementById('menuButton');
const nav=document.getElementById('nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));

const details={
  robot:{label:'PROJECT 01 / IOT & ROBOTICS',title:'AIROST IoT Robot',body:'A team-based IoT robotics project using a Raspberry Pi Pico W. The prototype combines line-following sensors, colour detection, motor and servo control, and Bluetooth commands for manual interaction. The project gave me practical experience connecting embedded hardware with programming logic.'},
  skin:{label:'PROJECT 02 / UI & UX DESIGN',title:'The Skin & Co. Website Redesign',body:'A group assignment to improve an online skincare shopping experience. Our redesign focused on clearer navigation, improved product presentation, more convenient payment choices and a clickable prototype to communicate the proposed user experience.'},
  coding:{label:'PROJECT 03 / PROGRAMMING',title:'Programming Foundations',body:'An ongoing learning collection covering C++ fundamentals, including variables, conditional statements, loops, arrays, functions and structured problem-solving. This section will grow as I complete more exercises and projects.'}
};
const dialog=document.getElementById('detailsDialog');
document.querySelectorAll('[data-detail]').forEach(button=>button.addEventListener('click',()=>{
  const item=details[button.dataset.detail];
  document.getElementById('dialogLabel').textContent=item.label;
  document.getElementById('dialogTitle').textContent=item.title;
  document.getElementById('dialogBody').textContent=item.body;
  dialog.showModal();
}));
document.getElementById('closeDialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});

const links=[...document.querySelectorAll('.nav-link')];
const sections=[...document.querySelectorAll('main section[id]')];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting)links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
  });
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>observer.observe(section));
