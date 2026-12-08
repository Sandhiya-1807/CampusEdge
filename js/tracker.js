// tracker.js: My Applications page and printing

function renderTracker(){
  const apps = JSON.parse(localStorage.getItem('eec_applications') || '[]');
  const empty = document.getElementById('trackerEmpty');
  const wrap  = document.getElementById('trackerTableWrap');
  const body  = document.getElementById('trackerBody');
  const summary = document.getElementById('trackerSummary');

  const counts = {total:apps.length, submitted:0, review:0, shortlisted:0, selected:0};
  apps.forEach(a=>{ if(counts[a.status]!==undefined) counts[a.status]++; });

  summary.innerHTML = `
    <div class="summary-card"><div class="summary-num">${counts.total}</div><div class="summary-label">Total Applied</div></div>
    <div class="summary-card"><div class="summary-num">${counts.submitted}</div><div class="summary-label">Submitted</div></div>
    <div class="summary-card"><div class="summary-num">${counts.review}</div><div class="summary-label">Under Review</div></div>
    <div class="summary-card"><div class="summary-num">${counts.selected}</div><div class="summary-label">Selected</div></div>
  `;

  if(!apps.length){
    empty.style.display='block';
    wrap.style.display='none';
    return;
  }
  empty.style.display='none';
  wrap.style.display='block';
  body.innerHTML = apps.map((a,i)=>{
    const s = statusConfig[a.status] || statusConfig.submitted;
    return `<tr>
      <td style="color:var(--muted);font-weight:600;">${i+1}</td>
      <td><strong style="display:block;font-size:0.9rem;">${a.role.split('—')[0].trim()}</strong>
          <span style="font-size:0.8rem;color:var(--muted);">${a.role.split('—')[1]?.trim()||''}</span></td>
      <td style="color:var(--muted);font-size:0.85rem;">${a.date}</td>
      <td style="font-size:0.85rem;">${a.name}</td>
      <td><span class="status-badge ${s.cls}"><span class="status-dot"></span>${s.label}</span></td>
    </tr>`;
  }).join('');
}

function clearApplications(){
  if(confirm('Clear all your application history? This cannot be undone.')){
    localStorage.removeItem('eec_applications');
    renderTracker();
  }
}

function printApplications(){
  const apps = JSON.parse(localStorage.getItem('eec_applications')||'[]');
  if(!apps.length){ alert('No applications to print!'); return; }
  const rows = apps.map((a,i)=>`
    <tr>
      <td>${i+1}</td>
      <td>${a.name}</td>
      <td>${a.role}</td>
      <td>${a.dept}</td>
      <td>${a.year}</td>
      <td>${a.date}</td>
      <td>${a.status.toUpperCase()}</td>
    </tr>`).join('');
  const win = window.open('','_blank');
  win.document.write(`
    <html><head><title>My Applications — CampusEdge</title>
    <style>
      body{font-family:Arial,sans-serif;padding:2rem;}
      h2{color:#1A56DB;}
      table{width:100%;border-collapse:collapse;margin-top:1rem;}
      th{background:#1A56DB;color:#fff;padding:10px;text-align:left;font-size:13px;}
      td{padding:10px;border-bottom:1px solid #ddd;font-size:13px;}
      .footer{margin-top:2rem;font-size:12px;color:#666;}
    </style></head>
    <body>
      <h2>📋 My Application History</h2>
      <p>Easwari Engineering College — CampusEdge Placement Portal</p>
      <p>Printed on: ${new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}</p>
      <table>
        <thead><tr><th>#</th><th>Name</th><th>Role Applied</th><th>Department</th><th>Year</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="footer">© 2025 CampusEdge — Easwari Engineering College | placements@eec.ac.in</div>
    </body></html>
  `);
  win.document.close();
  win.print();
}
