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
if (projects.length) {
  projectEmpty.hidden = true;
  projectList.innerHTML = projects.filter(project => project.verified).map(project => `
    <article class="project-card">
      <div class="project-visual">${project.image ? `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt || project.title)}" loading="lazy" width="800" height="450">` : `<span class="visual-placeholder" aria-hidden="true">${escapeHTML(project.mark || '{ }')}</span>`}</div>
      <div class="project-body"><div class="project-meta"><h3>${escapeHTML(project.title)}</h3><span class="project-status">${escapeHTML(project.status)}</span></div>
      <p>${escapeHTML(project.description)}</p><div class="project-tags">${project.technologies.map(tech => `<span>${escapeHTML(tech)}</span>`).join('')}</div>
      <div class="project-links">${project.repository ? `<a href="${safeURL(project.repository)}" target="_blank" rel="noopener noreferrer">Repository ↗</a>` : ''}${project.demo ? `<a href="${safeURL(project.demo)}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` : ''}</div></div>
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
