// employer.js: Employer login, dashboard, posting jobs, changing statuses

function empLogin(){
  const email = document.getElementById('emp-email').value.trim().toLowerCase();
  const pass  = document.getElementById('emp-pass').value;
  const err   = document.getElementById('emp-err');
  const account = employerAccounts[email];
  if(!account || account.password !== pass){
    err.style.display='block';
    err.textContent = account ? 'Wrong password. Please try again.' : 'Email not registered. Check the credentials below.';
    return;
  }
  err.style.display='none';
  localStorage.setItem('eec_emp_session', JSON.stringify({email, company: account.company}));
  renderDashboard();
}

function empLogout(){
  localStorage.removeItem('eec_emp_session');
  document.getElementById('dashLogin').style.display='block';
  document.getElementById('dashMain').style.display='none';
}

function renderDashboard(){
  const session = JSON.parse(localStorage.getItem('eec_emp_session')||'null');
  if(!session){ document.getElementById('dashLogin').style.display='block'; document.getElementById('dashMain').style.display='none'; return; }
  document.getElementById('dashLogin').style.display='none';
  document.getElementById('dashMain').style.display='block';
  document.getElementById('empWelcome').textContent = `Welcome, ${session.company}!`;
  const allApps = JSON.parse(localStorage.getItem('eec_applications')||'[]');
  const apps = allApps.filter(a => a.role.toLowerCase().includes(session.company.toLowerCase().split(' ')[0].toLowerCase()));
  const postedJobs = JSON.parse(localStorage.getItem('eec_jobs')||'[]').filter(j=>j.company===session.email||j.company===session.company);
  const shortlisted = apps.filter(a=>a.status==='shortlisted'||a.status==='selected').length;
  document.getElementById('dashStats').innerHTML=`
    <div class="dash-stat"><div class="dash-stat-num">${apps.length}</div><div class="dash-stat-label">Total Applications</div></div>
    <div class="dash-stat"><div class="dash-stat-num">${apps.filter(a=>a.status==='submitted').length}</div><div class="dash-stat-label">New / Unreviewed</div></div>
    <div class="dash-stat"><div class="dash-stat-num">${shortlisted}</div><div class="dash-stat-label">Shortlisted</div></div>
    <div class="dash-stat"><div class="dash-stat-num">${postedJobs.length}</div><div class="dash-stat-label">Jobs Posted</div></div>
  `;
  const tbody = document.getElementById('dashAppBody');
  document.getElementById('appCount').textContent = `${apps.length} total`;
  if(!apps.length){ tbody.innerHTML='<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:2rem;">No applications for your company yet</td></tr>'; }
  else {
    tbody.innerHTML = apps.map((a)=>{
      const s = statusConfig[a.status]||statusConfig.submitted;
      return `<tr>
        <td><strong>${a.name}</strong><br><span style="font-size:0.78rem;color:var(--muted);">${a.email}</span></td>
        <td style="font-size:0.82rem;">${a.role.split('—')[0].trim()}</td>
        <td style="font-size:0.82rem;">${a.dept}</td>
        <td style="font-size:0.82rem;color:var(--muted);">${a.date}</td>
        <td>${a.resumeLink ? `<a href="${a.resumeLink}" target="_blank" style="font-size:0.82rem;color:var(--blue);font-weight:600;text-decoration:none;">📄 View Resume</a>` : '<span style="color:var(--muted);font-size:0.78rem;">Not provided</span>'}</td>
        <td><span class="status-badge ${s.cls}"><span class="status-dot"></span>${s.label}</span></td>
        <td style="display:flex;gap:6px;flex-wrap:wrap;">
          ${a.status==='submitted' ? `<button class="action-btn action-reject" onclick="updateAppStatus(${a.id},'review')">📋 Review</button>` : ''}
          ${a.status==='review' ? `<button class="action-btn action-approve" onclick="updateAppStatus(${a.id},'shortlisted')">✅ Shortlist</button><button class="action-btn action-reject" onclick="updateAppStatus(${a.id},'submitted')">↩ Undo</button>` : ''}
          ${a.status==='shortlisted' ? `<button class="action-btn action-approve" onclick="updateAppStatus(${a.id},'interview')">🎯 Interview</button><button class="action-btn action-reject" onclick="updateAppStatus(${a.id},'review')">↩ Undo</button>` : ''}
          ${a.status==='interview' ? `<button class="action-btn action-approve" onclick="updateAppStatus(${a.id},'selected')">🎉 Select</button><button class="action-btn action-reject" onclick="updateAppStatus(${a.id},'shortlisted')">↩ Undo</button>` : ''}
          ${a.status==='selected' ? `<span style="color:#16A34A;font-size:0.82rem;font-weight:600;">✅ Done</span>` : ''}
        </td>
      </tr>`;
    }).join('');
  }
  const pjBody = document.getElementById('postedJobsBody');
  if(!postedJobs.length){ pjBody.innerHTML='<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:1.5rem;">No jobs posted yet. Use the form above!</td></tr>'; }
  else { pjBody.innerHTML = postedJobs.map(j=>`<tr><td>${j.role}</td><td>${j.type}</td><td>${j.duration||'—'}</td><td>${j.stipend||'—'}</td><td style="color:var(--muted);font-size:0.82rem;">${j.postedOn}</td></tr>`).join(''); }
}

function updateAppStatus(id, status){
  const apps = JSON.parse(localStorage.getItem('eec_applications')||'[]');
  const app = apps.find(a=>a.id===id);
  if(app){ app.status=status; localStorage.setItem('eec_applications',JSON.stringify(apps)); renderDashboard(); }
}

function postJob(){
  const title = document.getElementById('pj-title').value.trim();
  const type  = document.getElementById('pj-type').value;
  const dur   = document.getElementById('pj-duration').value.trim();
  const stip  = document.getElementById('pj-stipend').value.trim();
  if(!title||!type){ alert('Please fill in Job Title and Type.'); return; }
  const session = JSON.parse(localStorage.getItem('eec_emp_session')||'{}');
  const jobs_ = JSON.parse(localStorage.getItem('eec_jobs')||'[]');
  jobs_.push({company: session.company||'Employer', abbr: title.substring(0,2).toUpperCase(), role:title, type, duration:dur||'TBD', stipend:stip||'Negotiable', postedOn: new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})});
  localStorage.setItem('eec_jobs', JSON.stringify(jobs_));
  const notifs = getNotifs();
  notifs.unshift({id:Date.now(),icon:'🏢',text:`New job posted: ${title}. Apply now!`,time:'Just now',read:false});
  saveNotifs(notifs);
  document.getElementById('pj-title').value='';
  document.getElementById('pj-type').value='';
  document.getElementById('pj-duration').value='';
  document.getElementById('pj-stipend').value='';
  const msg = document.getElementById('postJobMsg');
  msg.style.display='block';
  setTimeout(()=>msg.style.display='none',3000);
  renderDashboard();
  populateRoleDropdown();
}
