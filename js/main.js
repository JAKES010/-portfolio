import { technologies, projects, journey } from '../data/portfolio.js';
import { initNavigation } from './navigation.js';
import { initInteractions } from './interactions.js';

const technologyList = document.querySelector('#technology-list');
technologyList.innerHTML = technologies.map(group => `
  <section class="tech-group" aria-label="${escapeHTML(group.category)} technologies">
    <h3>${escapeHTML(group.category)}</h3>
    <div class="tech-tags">${group.items.map(item => `<span class="tech-tag" title="${escapeHTML(item.status)}">${escapeHTML(item.name)}</span>`).join('')}</div>
  </section>`).join('');

const projectList = document.querySelector('#project-list');
const projectEmpty = document.querySelector('#project-empty');
const projectVisuals = {
  marketmate: '<div class="visual-flow visual-flow--marketplace"><span>CHATS</span><i aria-hidden="true"></i><span>DISCOVERY</span><i aria-hidden="true"></i><span>AI ORDER</span><i aria-hidden="true"></i><span>WALLET + FULFILMENT</span></div>',
  orderdesk: '<div class="visual-flow visual-flow--orderdesk"><span>DISCOVER</span><span>SERVER QUOTE</span><span>DEMO WALLET</span><span>TRACK ORDER</span></div>',
  heartanchor: '<div class="visual-network"><span>REQUEST</span><i aria-hidden="true"></i><span>DONOR</span><i aria-hidden="true"></i><span>VOLUNTEER</span></div>',
  campusflow: '<div class="visual-queue"><span><i>01</i> PRIORITIZE</span><span><i>02</i> ASSIGN</span><span><i>03</i> TRACK STATUS</span><span><i>04</i> REPORT</span></div>',
  goreloaded: '<div class="visual-transform"><span>TEXT</span><b aria-hidden="true">&rarr;</b><span>RULES</span><b aria-hidden="true">&rarr;</b><span>OUTPUT</span></div>',
  gigflow: '<div class="visual-gigflow"><span>GO + FIBER</span><span>SAMPLE GIGS &rarr; HTML</span><span>/health &rarr; JSON OK</span></div>'
};
if (projects.length) {
  projectEmpty.hidden = true;
  projectList.innerHTML = projects.filter(project => project.verified).map(project => `
    <article class="project-card${project.featured ? ' project-card--featured' : ''}" aria-labelledby="project-title-${escapeHTML(project.id)}">
      <div class="project-visual project-visual--${escapeHTML(project.visual)}">
        <span class="project-visual-label">${escapeHTML(project.imageLabel || (project.image ? 'PROJECT VISUAL' : 'CUSTOM PROJECT VISUAL'))}</span>
        ${project.image ? `<img class="project-visual-image" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.visualAlt)}" loading="lazy" decoding="async">` : `<div class="project-visual-art" role="img" aria-label="${escapeHTML(project.visualAlt)}">${projectVisuals[project.visual] || ''}</div>`}
      </div>
      <div class="project-body"><div class="project-meta"><h3 id="project-title-${escapeHTML(project.id)}">${escapeHTML(project.title)}</h3><span class="project-status">${escapeHTML(project.status)}</span></div>
      <p>${escapeHTML(project.description)}</p>${project.highlights?.length ? `<ul class="project-highlights">${project.highlights.map(highlight => `<li>${escapeHTML(highlight)}</li>`).join('')}</ul>` : ''}<p class="project-status-note">${escapeHTML(project.statusNote)}</p><div class="project-tags">${project.technologies.map(tech => `<span>${escapeHTML(tech)}</span>`).join('')}</div>
      <div class="project-links">${project.repository ? `<a href="${safeURL(project.repository)}" target="_blank" rel="noopener noreferrer">GitHub repository <span aria-hidden="true">&#8599;</span></a>` : ''}${project.demo ? `<a href="${safeURL(project.demo)}" target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">&#8599;</span></a>` : ''}</div></div>
    </article>`).join('');
  if (!projectList.innerHTML) projectEmpty.hidden = false;
}

const journeyList = document.querySelector('#journey-list');
const journeyNote = document.querySelector('.journey-note');
if (journey.length) {
  journeyNote.hidden = true;
  journeyList.innerHTML = journey.map(item => `<article class="journey-entry"><time>${escapeHTML(item.date || '')}</time><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></article>`).join('');
}

document.querySelector('#copyright-year').textContent = new Date().getFullYear();
initNavigation();
initInteractions();

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function safeURL(value = '') {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? escapeHTML(url.href) : '#'; }
  catch { return '#'; }
}
