// jobs.js: Opportunities page: search, filter, job cards

function applySearch(){
  const q = (document.getElementById('searchInput').value||'').toLowerCase();
  const type = document.getElementById('filterType').value;
  const minStipend = parseInt(document.getElementById('filterStipend').value)||0;
  const allJobs = JSON.parse(localStorage.getItem('eec_jobs')||'[]').concat(jobs);
  const filtered = allJobs.filter(j=>{
    const matchQ = !q || j.role.toLowerCase().includes(q) || j.company.toLowerCase().includes(q);
    const matchType = type==='all' || j.type===type;
    const stipendNum = parseInt((j.stipend||'').replace(/[^\d]/g,''))||0;
    const matchStipend = stipendNum >= minStipend;
    return matchQ && matchType && matchStipend;
  });
  const grid = document.getElementById('jobsGrid');
  const count = document.getElementById('resultCount');
  count.textContent = `Showing ${filtered.length} of ${allJobs.length} opportunities`;
  if(!filtered.length){
    grid.innerHTML=`<div class="no-results" style="grid-column:1/-1"><div class="nr-icon">🔍</div><p>No results found for your search.</p><button onclick="clearSearch()" style="margin-top:1rem;padding:8px 20px;background:var(--blue);color:#fff;border:none;border-radius:50px;font-size:0.85rem;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;">Clear Search</button></div>`;
    return;
  }
  grid.innerHTML = filtered.map(j=>`
    <div class="job-card">
      <div class="job-header">
        <div class="company-logo">${j.abbr||j.company.substring(0,2).toUpperCase()}</div>
        <span class="job-badge ${j.type==='internship'?'badge-intern':'badge-part'}">${j.type==='internship'?'Internship':'Part-time'}</span>
      </div>
      <h3>${j.role}</h3>
      <p class="job-company">${j.company}</p>
      <div class="job-details">
        <div class="job-detail"><span class="detail-icon">⏱️</span>${j.duration}</div>
        <div class="job-detail"><span class="detail-icon">💰</span>${j.stipend}</div>
      </div>
      <button class="apply-btn" onclick="showPage('apply',null)">Apply Now</button>
    </div>
  `).join('');
}

function populateRoleDropdown(){
  const select = document.getElementById('f-role');
  if(!select) return;
  Array.from(select.options).forEach(opt=>{
    if(opt.classList.contains('employer-option')) opt.remove();
  });
  const postedJobs = JSON.parse(localStorage.getItem('eec_jobs')||'[]');
  if(postedJobs.length){
    const divider = document.createElement('option');
    divider.disabled = true;
    divider.textContent = '── Newly Posted by Employers ──';
    divider.classList.add('employer-option');
    select.appendChild(divider);
    postedJobs.forEach(j=>{
      const opt = document.createElement('option');
      opt.value = `${j.role} — ${j.company}`;
      opt.textContent = `${j.role} — ${j.company}`;
      opt.classList.add('employer-option');
      select.appendChild(opt);
    });
  }
}

function clearSearch(){
  document.getElementById('searchInput').value = '';
  document.getElementById('filterType').value = 'all';
  document.getElementById('filterStipend').value = 'all';
  applySearch();
}
