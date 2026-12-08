// notifications.js: Bell icon and notification panel

function getNotifs(){ return JSON.parse(localStorage.getItem('eec_notifs')||JSON.stringify(defaultNotifs)); }

function saveNotifs(n){ localStorage.setItem('eec_notifs',JSON.stringify(n)); }

function renderNotifPanel(){
  const notifs = getNotifs();
  const list = document.getElementById('notifList');
  const dot = document.getElementById('notifDot');
  const unread = notifs.filter(n=>!n.read).length;
  dot.classList.toggle('show', unread>0);
  if(!notifs.length){ list.innerHTML='<div class="notif-empty">No notifications yet</div>'; return; }
  list.innerHTML = notifs.map(n=>`
    <div class="notif-item ${n.read?'':'unread'}" onclick="markRead(${n.id})">
      <div class="notif-icon">${n.icon}</div>
      <div class="notif-text"><p>${n.text}</p><span>${n.time}</span></div>
    </div>`).join('');
}

function toggleNotif(){
  const panel = document.getElementById('notifPanel');
  panel.classList.toggle('open');
  renderNotifPanel();
}

function markRead(id){
  const notifs = getNotifs();
  notifs.forEach(n=>{ if(n.id===id) n.read=true; });
  saveNotifs(notifs); renderNotifPanel();
}

function markAllRead(){
  const notifs = getNotifs();
  notifs.forEach(n=>n.read=true);
  saveNotifs(notifs); renderNotifPanel();
}

document.addEventListener('click',e=>{
  const panel = document.getElementById('notifPanel');
  if(!panel.contains(e.target) && !e.target.closest('.notif-bell')) panel.classList.remove('open');
});
