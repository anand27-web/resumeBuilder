const BACKEND_URL = 'http://localhost:3000';

let data = {
  personal: {
    fullName: 'John Doe',
    title: 'Senior Software Engineer',
    email: 'john.doe@example.com',
    phone: '+1-555-0199',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe'
  },
  summary: 'Experienced Software Engineer with a passion for developing innovative programs that expedite the efficiency and effectiveness of organizational success. Well-versed in technology and writing code to create systems that are reliable and user-friendly.',
  experience: [
    { id: '1', company: 'Tech Innovators Inc.', role: 'Senior Developer', startDate: 'Jan 2020', endDate: 'Present', description: 'Led a team of 5 developers to create a new microservices architecture.\nReduced system latency by 40% through optimized database queries.', location: 'San Francisco' },
    { id: '2', company: 'Web Solutions LLC', role: 'Full Stack Developer', startDate: 'Mar 2017', endDate: 'Dec 2019', description: 'Developed and maintained 10+ web applications using React and Node.js.\nCollaborated with designers to improve UI/UX, resulting in a 25% increase in user retention.', location: 'New York' }
  ],
  projects: [
    { id: '3', title: 'E-commerce Platform', techStack: 'React, Node.js, MongoDB', link: '', description: 'Built a scalable e-commerce platform handling over 10k daily active users.\nIntegrated Stripe API for seamless payment processing.', location: '2021' }
  ],
  education: [
    { id: '4', school: 'University of California, Berkeley', degree: 'B.S. Computer Science', startDate: '2013', endDate: '2017', description: 'GPA: 3.8/4.0', location: 'Berkeley, CA' }
  ],
  skills: '• Languages: JavaScript, Python, Java\n• Frameworks: React, Node.js, Express, Spring Boot\n• Databases: MongoDB, PostgreSQL, Redis\n• Cloud/DevOps: AWS, Docker, CI/CD',
  currentTemplate: 'template1'
};

document.addEventListener('DOMContentLoaded', () => {
  initStaticInputs();
  renderDynamicLists();
  renderPreview();
  lucide.createIcons();
});

function switchTab(tabId) {
  document.querySelectorAll('.tab-pane').forEach(el => el.classList.add('hidden'));
  document.getElementById(`tab-${tabId}`).classList.remove('hidden');
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('border-blue-600', 'text-blue-600', 'bg-blue-50/50');
    btn.classList.add('border-transparent', 'text-slate-500');
    if (btn.dataset.target === tabId) {
      btn.classList.add('border-blue-600', 'text-blue-600', 'bg-blue-50/50');
      btn.classList.remove('border-transparent', 'text-slate-500');
    }
  });
}

function setTemplate(templateName) {
  data.currentTemplate = templateName;
  document.querySelectorAll('.template-btn').forEach(btn => {
    if (btn.dataset.template === templateName) {
      btn.classList.add('border-blue-600', 'bg-blue-50/30');
      btn.classList.remove('border-slate-200', 'bg-white');
      const indicator = btn.querySelector('.theme-indicator');
      if(indicator) {
        indicator.classList.add('bg-blue-600');
        indicator.classList.remove('bg-slate-200');
      }
    } else {
      btn.classList.remove('border-blue-600', 'bg-blue-50/30');
      btn.classList.add('border-slate-200', 'bg-white');
      const indicator = btn.querySelector('.theme-indicator');
      if(indicator) {
        indicator.classList.remove('bg-blue-600');
        indicator.classList.add('bg-slate-200');
      }
    }
  });
  renderPreview();
}

function initStaticInputs() {
  ['fullName', 'title', 'email', 'phone', 'location', 'github', 'linkedin'].forEach(field => {
    document.getElementById(`p-${field}`).value = data.personal[field] || '';
  });
  document.getElementById('p-summary').value = data.summary;
  document.getElementById('e-skills').value = data.skills;

  const handleInput = (e) => {
    const id = e.target.id;
    if(id.startsWith('p-')) {
      if(id === 'p-summary') data.summary = e.target.value;
      else data.personal[id.replace('p-', '')] = e.target.value;
    } else if(id === 'e-skills') {
      data.skills = e.target.value;
    }
    renderPreview();
  };

  document.querySelectorAll('#tab-personal input, #tab-personal textarea, #tab-extras textarea').forEach(el => {
    el.addEventListener('input', handleInput);
  });
}

function renderDynamicLists() {
  const tplInput = (id, field, val, label, isFull=false) => `<div class="${isFull?'col-span-2':''}"><label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">${label}</label><input type="text" data-id="${id}" data-field="${field}" value="${val}" class="dyn-input w-full p-2.5 border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md text-sm shadow-sm transition-all"></div>`;
  const tplArea = (id, field, val, label) => `<div><div class="flex justify-between items-end mb-1.5"><label class="block text-xs font-bold text-slate-500 uppercase tracking-wider">${label}</label><button onclick="enhanceGrammar(this, '${id}', '${field}')" class="text-xs text-blue-600 font-bold hover:text-blue-800 transition-colors flex items-center gap-1 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded"><i data-lucide="sparkles" class="w-3 h-3"></i> AI Enhance</button></div><textarea data-id="${id}" data-field="${field}" rows="3" class="dyn-input w-full p-3 border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md text-sm shadow-sm transition-all custom-scrollbar resize-y">${val}</textarea></div>`;

  renderList('experience', 'experience-list', (item) => `
    <div class="grid grid-cols-2 gap-4 mb-3 pr-6">
      ${tplInput(item.id, 'company', item.company, 'Company')}
      ${tplInput(item.id, 'role', item.role, 'Role')}
      ${tplInput(item.id, 'startDate', item.startDate, 'Start Date')}
      ${tplInput(item.id, 'endDate', item.endDate, 'End Date')}
      ${tplInput(item.id, 'location', item.location || '', 'Location / Right Text', true)}
    </div>
    ${tplArea(item.id, 'description', item.description, 'Description / Achievements')}
  `);

  renderList('projects', 'projects-list', (item) => `
    <div class="grid grid-cols-2 gap-4 mb-3 pr-6">
      ${tplInput(item.id, 'title', item.title, 'Project Title', true)}
      ${tplInput(item.id, 'techStack', item.techStack, 'Tech Stack')}
      ${tplInput(item.id, 'location', item.location || '', 'Right Align Text (Date/Loc)')}
    </div>
    ${tplArea(item.id, 'description', item.description, 'Description')}
  `);

  renderList('education', 'education-list', (item) => `
    <div class="grid grid-cols-2 gap-4 mb-3 pr-6">
      ${tplInput(item.id, 'school', item.school, 'Institution')}
      ${tplInput(item.id, 'degree', item.degree, 'Degree')}
      ${tplInput(item.id, 'startDate', item.startDate, 'Start Date')}
      ${tplInput(item.id, 'endDate', item.endDate, 'End Date')}
      ${tplInput(item.id, 'description', item.description, 'Marks / Details')}
      ${tplInput(item.id, 'location', item.location || '', 'Right Align Text (Loc)')}
    </div>
  `);
  lucide.createIcons();
}

function renderList(section, containerId, templateFn) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  data[section].forEach(item => {
    const div = document.createElement('div');
    div.className = 'p-4 bg-white border border-slate-200 rounded-lg relative shadow-sm';
    div.innerHTML = `
      <button onclick="removeItem('${section}', '${item.id}')" class="absolute top-3 right-3 text-red-500 hover:text-red-700">
        <i data-lucide="trash-2" class="w-4 h-4"></i>
      </button>
      ${templateFn(item)}
    `;
    container.appendChild(div);
  });

  container.querySelectorAll('.dyn-input').forEach(input => {
    input.addEventListener('input', (e) => {
      const id = e.target.dataset.id;
      const field = e.target.dataset.field;
      const index = data[section].findIndex(x => x.id === id);
      if(index > -1) {
        data[section][index][field] = e.target.value;
        renderPreview();
      }
    });
  });
}

function addItem(section) {
  let newItem = { id: Date.now().toString(), location: '' };
  if (section === 'experience') newItem = { ...newItem, company: '', role: '', startDate: '', endDate: '', description: '' };
  if (section === 'education') newItem = { ...newItem, school: '', degree: '', startDate: '', endDate: '', description: '' };
  if (section === 'projects') newItem = { ...newItem, title: '', techStack: '', description: '' };
  data[section].push(newItem);
  renderDynamicLists();
  renderPreview();
}

function removeItem(section, id) {
  data[section] = data[section].filter(item => item.id !== id);
  renderDynamicLists();
  renderPreview();
}

function calculateLocalATS() {
  let score = 100;
  let feedback = [];

  if (!data.personal.email || !data.personal.phone) { score -= 10; feedback.push("Add complete contact information (Email & Phone)."); }
  if (!data.personal.linkedin) { score -= 5; feedback.push("Add a LinkedIn profile."); }

  const summaryWords = (data.summary || '').trim().split(/\s+/).length;
  if (!data.summary || summaryWords < 20) { score -= 10; feedback.push("Expand professional summary (aim for 30-50 words)."); }

  const skillsList = (data.skills || '').split(/[\n,]/).map(s => s.trim().replace(/^[•\-\*]\s*/, '')).filter(s => s);
  if (skillsList.length < 5) { score -= 10; feedback.push("Add more relevant skills (at least 5)."); } 

  if (data.experience.length === 0 && data.projects.length === 0) {
    score -= 20; feedback.push("Add at least one relevant work experience or academic project.");
  }

  if (data.education.length === 0) { score -= 10; feedback.push("Add your educational background."); } 

  return { 
    matchPercentage: Math.max(0, score), 
    missingKeywords: ["N/A (Offline Mode)"], 
    suggestions: feedback.length > 0 ? feedback : ["Your resume structure looks good!"] 
  };
}

async function generateAISummary() {
  const btn = document.getElementById('ai-summary-btn');
  btn.innerText = "Loading...";
  
  try {
    const response = await fetch(`${BACKEND_URL}/api/generate-summary`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        role: data.personal.title,
        experienceLevel: 'entry-level',
        skills: data.skills
      })
    });
    if (!response.ok) throw new Error("API request failed");
    const resultData = await response.json();
    document.getElementById('p-summary').value = resultData.summaries;
    data.summary = resultData.summaries;
    renderPreview();
  } catch (err) {
    alert("⚠️ AI Service unreachable.");
  } finally {
    btn.innerText = "✨ AI Generate";
  }
}

async function checkATS() {
  const jobDesc = document.getElementById('job-description').value;
  const btn = document.getElementById('ats-btn');
  
  if(!jobDesc) {
    alert("Please paste a job description first.");
    return;
  }
  
  btn.innerText = "Analyzing...";
  let result;

  try {
    const response = await fetch(`${BACKEND_URL}/api/ats-match`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resumeData: data,
        jobDescription: jobDesc
      })
    });
    if (!response.ok) throw new Error("API request failed");
    result = await response.json();
  } catch (err) {
    result = calculateLocalATS();
    result.suggestions.unshift("⚠️ AI Offline. Showing basic structural score.");
  } finally {
    btn.innerText = "✨ Analyze Match";
  }

  document.getElementById('ats-score').textContent = `${result.matchPercentage}/100`;
  document.getElementById('ats-score').className = `text-2xl font-bold ${result.matchPercentage >= 80 ? 'text-green-600' : result.matchPercentage >= 60 ? 'text-yellow-600' : 'text-red-600'}`;
  
  let fbHtml = '';
  if (result.missingKeywords && result.missingKeywords.length > 0) {
    fbHtml += `<p class="font-bold mt-2">Missing Keywords:</p><p class="mb-2 text-red-600">${result.missingKeywords.join(', ')}</p>`;
  }
  if (result.suggestions && result.suggestions.length > 0) {
    fbHtml += `<p class="font-bold">Feedback & Suggestions:</p><ul class="list-disc pl-4">${result.suggestions.map(s => `<li>${s}</li>`).join('')}</ul>`;
  }
  document.getElementById('ats-feedback').innerHTML = fbHtml;
}

async function enhanceGrammar(btnEl, itemId, field) {
  const textArea = btnEl.parentElement.nextElementSibling;
  const originalText = textArea.value;
  if(!originalText) return;

  btnEl.innerText = "⏳...";
  
  try {
    const response = await fetch(`${BACKEND_URL}/api/grammar-check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: originalText })
    });
    if (!response.ok) throw new Error("API request failed");
    const resultData = await response.json();
    const revisedText = resultData.revisedText;
    
    textArea.value = revisedText.trim();
    ['experience', 'projects'].forEach(sec => {
      const idx = data[sec].findIndex(x => x.id === itemId);
      if(idx > -1) data[sec][idx][field] = revisedText.trim();
    });
    renderPreview();
  } catch (err) {
    alert("⚠️ AI Service unreachable.");
  } finally {
    btnEl.innerText = "✨ AI Enhance";
  }
}

function formatBullets(text) {
  return text.split('\n').filter(line => line.trim()).map(line => `<li class="pl-1 mb-0.5">${line.replace(/^[-•]\s*/, '')}</li>`).join('');
}

function renderPreview() {
  const p = data.personal;
  let html = '';

  if (data.currentTemplate === 'custom' && data.customTemplateHtml) {
    html = data.customTemplateHtml;
  } else if (data.currentTemplate === 'template1') {
    const contactItems = [p.phone, p.email, p.linkedin, p.github, p.location].filter(Boolean);
    const contactHtml = contactItems.map((item, index) => 
      `<span>${index > 0 ? '| ' : ''}${item}</span>`
    ).join('');

    html += `
      <div class="font-sans text-[15px] leading-snug tpl-1">
        
        <div class="resume-header" style="text-align: center;">
          <h1 class="header-name" style="margin-bottom: 8px;">
            ${p.fullName || 'Name'}
          </h1>
          <div class="header-links" style="flex-wrap: wrap; justify-content: center;">
            ${contactHtml}
          </div>
        </div>
    `;

    if (data.summary) {
      html += `
        <div class="mb-4">
          <h3 class="text-sm font-bold uppercase border-b border-black pb-0.5 mb-2 text-black">Professional Summary</h3>
          <p class="text-sm text-justify whitespace-pre-line">${data.summary}</p>
        </div>
      `;
    }

    if (data.education.length > 0) {
      html += `
        <div class="mb-4">
          <h3 class="text-sm font-bold uppercase border-b border-black pb-0.5 mb-2 text-black">Education</h3>
          <div class="space-y-3">
      `;
      data.education.forEach(edu => {
        html += `
          <div>
            <div class="flex justify-between font-bold text-sm text-black">
              <span>${edu.school}</span>
              <span class="font-normal">${edu.location}</span>
            </div>
            <div class="flex justify-between text-sm text-black">
              <span>${edu.degree} ${edu.description ? `| ${edu.description}` : ''}</span>
              <span>${edu.startDate}${edu.endDate ? `-${edu.endDate}` : ''}</span>
            </div>
          </div>
        `;
      });
      html += `</div></div>`;
    }

    if (data.skills) {
      html += `
        <div class="mb-4">
          <h3 class="text-sm font-bold uppercase border-b border-black pb-0.5 mb-2 text-black">Technical Skills</h3>
          <div class="text-sm text-black whitespace-pre-line">${data.skills}</div>
        </div>
      `;
    }

    if (data.projects.length > 0) {
      html += `
        <div class="mb-4">
          <h3 class="text-sm font-bold uppercase border-b border-black pb-0.5 mb-2 text-black">Projects</h3>
          <div class="space-y-4">
      `;
      data.projects.forEach(proj => {
        html += `
          <div>
            <div class="flex justify-between text-sm text-black font-bold mb-1">
              <span>${proj.title}</span>
              <span class="font-normal">${proj.location || ''}</span>
            </div>
            <div class="text-sm text-black mb-1 italic">${proj.techStack}</div>
            <ul class="list-disc list-outside ml-4 text-sm space-y-0.5 text-justify">${formatBullets(proj.description)}</ul>
          </div>
        `;
      });
      html += `</div></div>`;
    }

    if (data.experience.length > 0) {
      html += `
        <div class="mb-4">
          <h3 class="text-sm font-bold uppercase border-b border-black pb-0.5 mb-2 text-black">Experience</h3>
          <div class="space-y-4">
      `;
      data.experience.forEach(exp => {
        html += `
          <div>
            <div class="flex justify-between text-sm text-black font-bold mb-1">
              <span>${exp.company}</span>
              <span class="font-normal">${exp.location || ''}</span>
            </div>
            <div class="flex justify-between text-sm text-black mb-1 italic">
              <span>${exp.role}</span>
              <span class="not-italic">${exp.startDate} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
            </div>
            <ul class="list-disc list-outside ml-4 text-sm space-y-0.5 text-justify">${formatBullets(exp.description)}</ul>
          </div>
        `;
      });
      html += `</div></div>`;
    }
    html += `</div>`;
  } else if (data.currentTemplate === 'template2') {
    const themeColor = 'text-[#002060]'; 
    const h3Style = `text-sm font-bold uppercase ${themeColor} border-b-[1.5px] border-black pb-0.5 mb-2`;

    const contactItems2 = [p.phone, p.email, p.linkedin, p.github, p.location].filter(Boolean);
    const contactHtml2 = contactItems2.map((item, index) => 
      `<span class="${index > 0 ? themeColor : ''}">${index > 0 ? '| ' : ''}${item}</span>`
    ).join('');

    html += `
      <div class="font-sans text-[14px] leading-relaxed">
        <div class="text-center mb-6 relative pt-1">
          <h1 class="text-3xl font-bold ${themeColor} mb-1">${p.fullName || 'Name'}</h1>
          <h2 class="text-sm text-black mb-2">${p.title || 'Title'}</h2>
          <div class="text-[13px] font-bold text-black flex justify-center flex-wrap gap-1">
            ${contactHtml2}
          </div>
        </div>
    `;

    if (data.summary) {
      html += `
        <div class="mb-4">
          <h3 class="${h3Style}">Objective</h3>
          <p class="text-[13px] text-justify whitespace-pre-line">${data.summary}</p>
        </div>
      `;
    }

    if (data.education.length > 0) {
      html += `
        <div class="mb-4">
          <h3 class="${h3Style}">Education</h3>
          <div class="space-y-2">
      `;
      data.education.forEach(edu => {
        html += `
          <div>
            <div class="flex justify-between font-bold text-[13px] ${themeColor}">
              <span>${edu.school}${edu.location ? `, ${edu.location}` : ''}</span>
              <span>${edu.startDate} ${edu.endDate ? `- ${edu.endDate}` : ''}</span>
            </div>
            <div class="flex justify-between text-[13px] text-black">
              <span>${edu.degree}</span>
              <span>${edu.description}</span>
            </div>
          </div>
        `;
      });
      html += `</div></div>`;
    }

    if (data.skills) {
      html += `
        <div class="mb-4">
          <h3 class="${h3Style}">Skills</h3>
          <div class="text-[13px] text-black whitespace-pre-line">${data.skills.replace(/•/g, `<span class="font-bold ${themeColor}">$&</span>`)}</div>
        </div>
      `;
    }

    if (data.experience.length > 0) {
      html += `
        <div class="mb-4">
          <h3 class="${h3Style}">Internships / Experience</h3>
          <div class="space-y-3">
      `;
      data.experience.forEach(exp => {
        html += `
          <div>
            <div class="flex justify-between font-bold text-[13px] ${themeColor}">
              <span>${exp.role}</span>
              <span>${exp.startDate} ${exp.endDate ? `- ${exp.endDate}` : ''}</span>
            </div>
            <div class="flex justify-between font-bold text-[13px] text-black mb-1">
              <span>${exp.company}</span>
              <span>${exp.location || ''}</span>
            </div>
            <ul class="list-disc list-outside ml-4 text-[13px] space-y-0.5">${formatBullets(exp.description)}</ul>
          </div>
        `;
      });
      html += `</div></div>`;
    }

    if (data.projects.length > 0) {
      html += `
        <div class="mb-4">
          <h3 class="${h3Style}">Academic Projects</h3>
          <div class="space-y-3">
      `;
      data.projects.forEach(proj => {
        html += `
          <div>
            <div class="font-bold text-[13px] ${themeColor} mb-0.5">${proj.title} ${proj.location ? `(${proj.location})` : ''}</div>
            <ul class="list-disc list-outside ml-4 text-[13px] space-y-0.5">${formatBullets(proj.description)}</ul>
          </div>
        `;
      });
      html += `</div></div>`;
    }
    html += `</div>`;
  }

  document.getElementById('resume-page').innerHTML = html;
}

function fillTempData() {
  data = {
    personal: {
      fullName: 'John Doe',
      title: 'Senior Software Engineer',
      email: 'john.doe@example.com',
      phone: '+1-555-0199',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/johndoe',
      github: 'github.com/johndoe'
    },
    summary: 'Experienced Software Engineer with a passion for developing innovative programs that expedite the efficiency and effectiveness of organizational success. Well-versed in technology and writing code to create systems that are reliable and user-friendly.',
    experience: [
      { id: Date.now().toString() + '1', company: 'Tech Innovators Inc.', role: 'Senior Developer', startDate: 'Jan 2020', endDate: 'Present', description: 'Led a team of 5 developers to create a new microservices architecture.\nReduced system latency by 40% through optimized database queries.', location: 'San Francisco' },
      { id: Date.now().toString() + '2', company: 'Web Solutions LLC', role: 'Full Stack Developer', startDate: 'Mar 2017', endDate: 'Dec 2019', description: 'Developed and maintained 10+ web applications using React and Node.js.\nCollaborated with designers to improve UI/UX, resulting in a 25% increase in user retention.', location: 'New York' }
    ],
    projects: [
      { id: Date.now().toString() + '3', title: 'E-commerce Platform', techStack: 'React, Node.js, MongoDB', link: '', description: 'Built a scalable e-commerce platform handling over 10k daily active users.\nIntegrated Stripe API for seamless payment processing.', location: '2021' }
    ],
    education: [
      { id: Date.now().toString() + '4', school: 'University of California, Berkeley', degree: 'B.S. Computer Science', startDate: '2013', endDate: '2017', description: 'GPA: 3.8/4.0', location: 'Berkeley, CA' }
    ],
    skills: '• Languages: JavaScript, Python, Java\n• Frameworks: React, Node.js, Express, Spring Boot\n• Databases: MongoDB, PostgreSQL, Redis\n• Cloud/DevOps: AWS, Docker, CI/CD',
    currentTemplate: data.currentTemplate
  };
  
  initStaticInputs();
  renderDynamicLists();
  renderPreview();
}