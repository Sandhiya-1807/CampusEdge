// apply.js: Application form validation and saving

function showFileName(input){
  const label = document.getElementById('fileName');
  label.textContent = input.files[0] ? '✔ ' + input.files[0].name : '';
}

function submitForm(){
  let valid = true;
  const checks = [
    {id:'f-name',err:'err-name',check:v=>v.trim().length>1},
    {id:'f-email',err:'err-email',check:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)},
    {id:'f-phone',err:'err-phone',check:v=>/^\d{10}$/.test(v.replace(/\s/g,''))},
    {id:'f-id',err:'err-id',check:v=>v.trim().length>2},
    {id:'f-dept',err:'err-dept',check:v=>v!==''},
    {id:'f-year',err:'err-year',check:v=>v!==''},
    {id:'f-role',err:'err-role',check:v=>v!==''},
  ];
  checks.forEach(({id,err,check})=>{
    const el = document.getElementById(id);
    const ok = check(el.value);
    el.classList.toggle('error',!ok);
    document.getElementById(err).classList.toggle('show',!ok);
    if(!ok) valid=false;
  });
  const resume = document.getElementById('f-resume');
  const resumeErr = document.getElementById('err-resume');
  if(!resume.value.trim() || !resume.value.startsWith('http')){
    resumeErr.classList.add('show');
    valid=false;
  } else { resumeErr.classList.remove('show'); }
  if(valid){
    const application = {
      id: Date.now(),
      name: document.getElementById('f-name').value,
      email: document.getElementById('f-email').value,
      role: document.getElementById('f-role').value,
      dept: document.getElementById('f-dept').value,
      year: document.getElementById('f-year').value,
      resumeLink: document.getElementById('f-resume').value,
      date: new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}),
      status: 'submitted'
    };
    const existing = JSON.parse(localStorage.getItem('eec_applications') || '[]');
    existing.push(application);
    localStorage.setItem('eec_applications', JSON.stringify(existing));
    document.getElementById('successMsg').classList.add('show');
    window.scrollTo({top:0,behavior:'smooth'});
    // Auto redirect to tracker after 3 seconds
    let count = 3;
    const countdown = document.getElementById('redirectCountdown');
    const timer = setInterval(()=>{
      count--;
      if(count > 0){
        countdown.textContent = `Redirecting to My Applications in ${count} seconds...`;
      } else {
        clearInterval(timer);
        document.getElementById('successMsg').classList.remove('show');
        showPage('tracker', null);
      }
    }, 1000);
  }
}
