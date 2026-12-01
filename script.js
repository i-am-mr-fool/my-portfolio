const navButtons=[...document.querySelectorAll('.nav-link')];
const navShell=document.querySelector('.nav-shell');
const navSlider=document.getElementById('navSlider');
const sections=[...document.querySelectorAll('.section')];
const mobileMenu=document.getElementById('mobileMenu');
let current='home';

function moveSlider(button){
  if(!button||window.innerWidth<=800)return;
  const shell=navShell.getBoundingClientRect(), rect=button.getBoundingClientRect();
  navSlider.style.width=rect.width+'px';
  navSlider.style.transform=`translateX(${rect.left-shell.left-5}px)`;
}
function showSection(id){
  const target=document.getElementById(id);
  if(!target)return;
  current=id;
  sections.forEach(s=>s.classList.toggle('active-section',s.id===id));
  navButtons.forEach(b=>b.classList.toggle('active',b.dataset.target===id));
  moveSlider(navButtons.find(b=>b.dataset.target===id));
  navShell.classList.remove('open');
  if(mobileMenu)mobileMenu.setAttribute('aria-expanded','false');
  window.scrollTo({top:0,behavior:'smooth'});
  history.replaceState(null,'','#'+id);
}
document.querySelectorAll('[data-target]').forEach(el=>el.addEventListener('click',()=>showSection(el.dataset.target)));
window.addEventListener('resize',()=>moveSlider(navButtons.find(b=>b.dataset.target===current)));
mobileMenu?.addEventListener('click',()=>{
  navShell.classList.toggle('open');
  mobileMenu.setAttribute('aria-expanded',navShell.classList.contains('open'));
});
const initial=location.hash.replace('#','');
if(sections.some(s=>s.id===initial))showSection(initial);else moveSlider(navButtons[0]);

const themeToggle=document.getElementById('themeToggle');
const themeIcon=document.getElementById('themeIcon');
const savedTheme=localStorage.getItem('nahid-theme');
if(savedTheme==='light')document.body.classList.add('light');
function updateThemeIcon(){themeIcon.textContent=document.body.classList.contains('light')?'☾':'☼';}
updateThemeIcon();
themeToggle.addEventListener('click',()=>{
  document.body.classList.toggle('light');
  localStorage.setItem('nahid-theme',document.body.classList.contains('light')?'light':'dark');
  updateThemeIcon();
});
document.getElementById('year').textContent=new Date().getFullYear();
window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('pageProgress').style.width=(max>0?window.scrollY/max*100:0)+'%';
});
// Scroll-driven brand zoom: scales the logo gently in and out with scroll direction.
let lastScroll=window.scrollY;
const brand=document.querySelector('.brand');
window.addEventListener('scroll',()=>{
  const now=window.scrollY, delta=now-lastScroll;
  const scale=Math.max(.88,Math.min(1.12,1+Math.min(35,Math.abs(delta))*.003*(delta>=0?1:-1)));
  brand.style.transform=`scale(${scale})`;
  brand.style.transition='transform .35s cubic-bezier(.2,.8,.2,1)';
  lastScroll=now;
},{passive:true});
