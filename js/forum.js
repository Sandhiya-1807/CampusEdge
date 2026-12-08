// forum.js: Forum questions

function renderFAQ(){
  const container = document.getElementById('forumQA');
  container.innerHTML = faqs.map((faq,i)=>`
    <div class="qa-card">
      <div class="qa-question" onclick="toggleFAQ(${i})">
        <div class="q-icon">Q</div>
        <p>${faq.q}</p>
        <span class="qa-toggle" id="toggle-${i}">﹢</span>
      </div>
      <div class="qa-answer" id="answer-${i}">
        <p class="a-label">Answer</p>
        <p>${faq.a}</p>
      </div>
    </div>
  `).join('');
}

function toggleFAQ(i){
  const ans = document.getElementById('answer-'+i);
  const tog = document.getElementById('toggle-'+i);
  const isOpen = ans.classList.contains('open');
  ans.classList.toggle('open',!isOpen);
  tog.textContent = isOpen ? '﹢' : '－';
}

function postQuestion(){
  const val = document.getElementById('newQuestion').value.trim();
  if(!val) return;
  const container = document.getElementById('postedQuestions');
  const div = document.createElement('div');
  div.className = 'posted-q';
  div.innerHTML = `<p class="author">You · Just now</p><p>${val}</p>`;
  container.appendChild(div);
  document.getElementById('newQuestion').value = '';
}
