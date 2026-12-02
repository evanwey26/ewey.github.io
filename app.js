'use strict';
(() => {
const d = window.PORTFOLIO, p = d.profile, main = document.querySelector('#main');
const page = document.body.dataset.page;
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe = x => /^(https?:\/\/|mailto:)/i.test(x || '') || (!!x && !/^[a-z][a-z\d+.-]*:|^\/\//i.test(x)) ? esc(x) : '';
const link = (url, label, cls='') => safe(url) ? `<a class="${cls}" href="${safe(url)}">${esc(label)}</a>` : '';
const empty = () => '<p class="placeholder">[Your writing]</p>';
const paras = xs => xs?.length ? xs.map(x => `<p>${esc(x)}</p>`).join('') : empty();
const section = (title, xs) => `<section class="prose"><h2>${esc(title)}</h2>${paras(xs)}</section>`;
const projects = d.projects.filter(x => x.visible);
const projectURL = x => `project.html?id=${encodeURIComponent(x.id)}`;
const cards = xs => `<div class="project-list">${xs.map(x => `<article class="project-card"><p class="eyebrow">${esc(x.category)}${x.dates ? ' · '+esc(x.dates) : ''}</p><h2>${link(projectURL(x),x.title)}</h2>${x.summary?.length ? paras(x.summary) : ''}<p class="tools">${x.tools.map(esc).join(' / ')}</p></article>`).join('')}</div>`;
const heading = (eyebrow,title) => `<p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1>`;
const contact = () => [link('mailto:'+p.email,p.email), link(p.linkedin,'LinkedIn'),link(p.github,'GitHub'),link(p.resume,'Résumé (PDF)')].filter(Boolean).join('<span aria-hidden="true"> · </span>');
const gldnav = () => `<nav class="section-nav" aria-label="GLD sections">${link('about.html','About Me')}${d.insights.map((x,i)=>link(`insight-${i+1}.html`,x.title)).join('')}${link('leadership.html','Leadership')}</nav>`;
function image(f) { return f.image && safe(f.image) ? `<figure><img src="${safe(f.image)}" alt="${esc(f.alt)}" loading="lazy"><figcaption>${paras(f.caption)}</figcaption></figure>` : ''; }
function artifact(a,label,id) { return `<section class="artifact" id="${id}"><p class="eyebrow">${label}</p><h3>${esc(a.title || '[Artifact title]')}</h3>${a.context ? `<p>${esc(a.context)}</p>` : ''}${image(a)}${link(a.file,'View artifact','button secondary')}${a.image?'':paras(a.caption)}</section>`; }
function projectBody(x) {
 return `<article class="case-study"><p class="eyebrow">${esc(x.category)}${x.dates?' · '+esc(x.dates):''}</p><h1>${esc(x.title)}</h1><p class="tools">${x.tools.map(esc).join(' / ')}</p>${x.role?`<p><strong>Role:</strong> ${esc(x.role)}</p>`:''}${paras(x.summary)}${section('Problem',x.problem)}${section('My contribution',x.contribution)}${section('Methods and decisions',x.method)}${(x.figures||[]).map(image).join('')}${section('Results and evidence',x.results)}${section('Limitations',x.limitations)}${section('Next steps',x.nextSteps)}${x.links?.length?`<div class="resources">${x.links.map(a=>link(a.url,a.label)).join(' ')}</div>`:''}</article>`;
}
document.querySelector('#header').innerHTML = `<div class="header-inner">${link('index.html',p.name,'brand')}<nav aria-label="Main">${[['index.html','Home','home'],['projects.html','Projects','projects'],['about.html','About Me','about'],['gld.html','GLD Research','gld']].map(([href,text,key])=>`<a href="${href}"${page===key?' aria-current="page"':''}>${text}</a>`).join('')}</nav></div>`;
document.querySelector('#footer').innerHTML = `<div>${esc(p.name)} · ${esc(p.field)}</div><div class="contact">${contact()}</div>`;
let html='';
if(page==='home') html = `<section class="hero">${heading(p.university,p.name)}<p class="subtitle">${esc(p.field)} · ${esc(p.graduation)}</p>${paras(p.intro)}<div class="actions">${link('projects.html','Explore projects','button')}${link('gld.html','GLD Research','button secondary')}</div></section><section><h2>Selected work</h2>${cards(projects.filter(x=>x.featured))}</section><section class="experience"><h2>Experience</h2>${d.roles.map(r=>`<article><h3>${esc(r.title)}</h3><p>${esc(r.organization)}<br>${esc(r.dates)}</p>${r.writing?.length?paras(r.writing):''}</article>`).join('')}</section>`;
if(page==='about') html = heading('Biography','About Me')+`<div class="about-grid"><div class="prose">${paras(p.bio)}<dl><dt>University</dt><dd>${esc(p.university)}</dd><dt>Major</dt><dd>${esc(p.field)}</dd><dt>Minor</dt><dd>${esc(p.minor)}</dd><dt>Graduation</dt><dd>${esc(p.graduation)}</dd><dt>GPA</dt><dd>${esc(p.gpa)}</dd><dt>GLD pathway</dt><dd>Research · in progress</dd></dl></div>${p.headshot&&safe(p.headshot)?`<img class="headshot" src="${safe(p.headshot)}" alt="${esc(p.headshotAlt)}">`:''}</div>`+gldnav();
if(page==='projects') html=heading('Engineering portfolio','Projects')+cards(projects);
if(page==='project') { const x=projects.find(x=>x.id===new URLSearchParams(location.search).get('id')); html=x?link('projects.html','All projects','back')+projectBody(x):heading('Projects','Project not found')+link('projects.html','Browse projects'); if(x)document.title=x.title+' | '+p.name; }
if(page==='gld') html=heading('Graduation with Leadership Distinction','Research')+gldnav()+`<div class="gld-index">${link('about.html','About Me','index-row')}${d.insights.map((x,i)=>link(`insight-${i+1}.html`,x.title,'index-row')).join('')}${link('leadership.html','Leadership','index-row')}</div>`;
if(/^insight-[123]$/.test(page)) { const i=Number(page.at(-1))-1, x=d.insights[i]; html=heading('GLD · Research',x.title)+gldnav()+`<div class="prose learning">${paras(x.statement)}</div><div class="prose">${paras(x.reflection)}</div><nav class="section-nav" aria-label="Artifacts">${link('#classroom','Classroom artifact')}${link('#beyond','Beyond-classroom artifact')}</nav><div class="artifact-grid">${artifact(x.classroom,'Within the classroom','classroom')}${artifact(x.beyond,'Beyond the classroom','beyond')}</div>`; }
if(page==='leadership') { const x=d.leadership; html=heading('GLD · Research',x.title)+gldnav()+section('Problem and context',x.problem)+section('Recommendations and connection to insights',x.recommendations)+section('Implementation plan',x.implementation)+section('Evaluation',x.evaluation)+(x.references?.length?section('References',x.references):''); }
main.innerHTML=(d.draft?'<aside class="draft-notice">Draft template · Add your writing and artifacts before submission or job applications.</aside>':'')+html;
})();
