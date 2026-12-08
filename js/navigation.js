// navigation.js: Switching between pages and the mobile menu

function showPage(page, linkEl){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  if(linkEl) linkEl.classList.add('active');
  if(page==='tracker') renderTracker();
  if(page==='opportunities') applySearch();
  if(page==='apply') populateRoleDropdown();
  if(page==='employer') renderDashboard();
  document.getElementById('notifPanel').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}

function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
}
