import {
  UI_TRANSLATIONS,
  LEGAL_DOMAINS,
  SAMPLE_SCENARIOS
} from './legalKnowledgeBase.js';
import { INDIAN_ACTS_DATA } from './statutesData.js';
import { analyzeLegalQuery } from './nlpEngine.js';

const state = {
  lang: 'en',
  activeDomainId: null,
  activeActTabId: INDIAN_ACTS_DATA[0].id,
  messages: [],
  isProcessing: false
};

// DOM References
const el = {
  leftSidebar: document.getElementById('leftSidebar'),
  sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
  sidebarBackdrop: document.getElementById('sidebarBackdrop'),
  domainList: document.getElementById('domainList'),
  langButtons: document.querySelectorAll('.lang-btn'),
  welcomeHero: document.getElementById('welcomeHero'),
  sampleScenariosGrid: document.getElementById('sampleScenariosGrid'),
  chatMessages: document.getElementById('chatMessages'),
  chatScrollArea: document.getElementById('chatScrollArea'),
  chatForm: document.getElementById('chatForm'),
  userInput: document.getElementById('userInput'),
  sendBtn: document.getElementById('sendBtn'),
  clearChatBtn: document.getElementById('clearChatBtn'),
  activeLangIndicator: document.getElementById('activeLangIndicator'),
  // Translated UI elements
  heroTitle: document.getElementById('heroTitle'),
  heroSubtitle: document.getElementById('heroSubtitle'),
  scenariosHeading: document.getElementById('scenariosHeading'),
  langLabel: document.getElementById('langLabel'),
  domainsLabel: document.getElementById('domainsLabel'),
  disclaimerTitle: document.getElementById('disclaimerTitle'),
  disclaimerText: document.getElementById('disclaimerText'),
  // Modals
  openActsModalBtn: document.getElementById('openActsModalBtn'),
  openArchModalBtn: document.getElementById('openArchModalBtn'),
  actsModal: document.getElementById('actsModal'),
  archModal: document.getElementById('archModal'),
  actsTabs: document.getElementById('actsTabs'),
  actsSearchInput: document.getElementById('actsSearchInput'),
  actsContent: document.getElementById('actsContent'),
  toast: document.getElementById('toast')
};

function init() {
  renderDomains();
  renderSampleScenarios();
  renderActsTabs();
  renderActsContent();
  applyLanguageUI();
  bindEvents();
}

function bindEvents() {
  // Sidebar toggle
  el.sidebarToggleBtn.addEventListener('click', toggleSidebar);
  el.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  // Language switcher
  el.langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== state.lang) {
        state.lang = nextLang;
        el.langButtons.forEach((b) => b.classList.toggle('active', b.dataset.lang === nextLang));
        applyLanguageUI();
        showToast(`Language switched to ${nextLang === 'kn' ? 'ಕನ್ನಡ (Kannada)' : nextLang === 'hinglish' ? 'Hinglish' : 'English'}`);
      }
    });
  });

  // Chat submit
  el.chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitQuery(el.userInput.value);
  });

  // Enter to send, Shift+Enter for newline
  el.userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitQuery(el.userInput.value);
    }
  });

  // Auto-resize textarea
  el.userInput.addEventListener('input', () => {
    el.userInput.style.height = 'auto';
    el.userInput.style.height = `${Math.min(el.userInput.scrollHeight, 120)}px`;
  });

  // Clear chat
  el.clearChatBtn.addEventListener('click', clearChat);

  // Modals open/close
  el.openActsModalBtn.addEventListener('click', () => openModal(el.actsModal));
  el.openArchModalBtn.addEventListener('click', () => openModal(el.archModal));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-modal');
      closeModal(document.getElementById(targetId));
    });
  });

  [el.actsModal, el.archModal].forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(el.actsModal);
      closeModal(el.archModal);
    }
  });

  // Acts search filter
  el.actsSearchInput.addEventListener('input', renderActsContent);

  // Initial mobile check: collapse sidebar on narrow screens
  if (window.innerWidth <= 980) {
    el.leftSidebar.classList.add('collapsed');
    el.sidebarToggleBtn.setAttribute('aria-expanded', 'false');
  }
}

function toggleSidebar() {
  const willCollapse = !el.leftSidebar.classList.contains('collapsed');
  el.leftSidebar.classList.toggle('collapsed', willCollapse);
  el.sidebarToggleBtn.setAttribute('aria-expanded', String(!willCollapse));

  if (window.innerWidth <= 980) {
    el.sidebarBackdrop.hidden = willCollapse;
  }
}

function closeMobileSidebar() {
  if (window.innerWidth <= 980) {
    el.leftSidebar.classList.add('collapsed');
    el.sidebarToggleBtn.setAttribute('aria-expanded', 'false');
    el.sidebarBackdrop.hidden = true;
  }
}

function applyLanguageUI() {
  const t = UI_TRANSLATIONS[state.lang] || UI_TRANSLATIONS.en;
  el.heroTitle.textContent = t.heroTitle;
  el.heroSubtitle.textContent = t.heroSubtitle;
  el.scenariosHeading.textContent = t.scenariosHeading;
  el.langLabel.textContent = t.langLabel;
  el.domainsLabel.textContent = t.domainsLabel;
  el.disclaimerTitle.textContent = t.disclaimerTitle;
  el.disclaimerText.textContent = t.disclaimerText;
  el.activeLangIndicator.textContent = t.modeIndicator;
}

function renderDomains() {
  el.domainList.innerHTML = '';
  LEGAL_DOMAINS.forEach((domain) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'domain-btn';
    btn.dataset.domainId = domain.id;
    btn.innerHTML = `
      <span class="domain-icon" aria-hidden="true">${domain.icon}</span>
      <span class="domain-info">
        <span class="domain-name">${escapeHtml(domain.name)}</span>
        <span class="domain-sub">${escapeHtml(domain.sub)}</span>
      </span>
    `;
    btn.addEventListener('click', () => {
      state.activeDomainId = domain.id;
      document.querySelectorAll('.domain-btn').forEach((d) => {
        d.classList.toggle('active', d.dataset.domainId === domain.id);
      });
      const autoText = domain.autoQuery[state.lang] || domain.autoQuery.en;
      el.userInput.value = autoText;
      el.userInput.focus();
      closeMobileSidebar();
      submitQuery(autoText);
    });
    el.domainList.appendChild(btn);
  });
}

function renderSampleScenarios() {
  el.sampleScenariosGrid.innerHTML = '';
  SAMPLE_SCENARIOS.forEach((sc) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'scenario-card';
    card.innerHTML = `
      <span class="scenario-domain-tag">${escapeHtml(sc.domain)}</span>
      <span class="scenario-title">${escapeHtml(sc.title)}</span>
      <span class="scenario-query">"${escapeHtml(sc.query)}"</span>
    `;
    card.addEventListener('click', () => submitQuery(sc.query));
    el.sampleScenariosGrid.appendChild(card);
  });
}

function submitQuery(rawText) {
  const query = (rawText || '').trim();
  if (!query || state.isProcessing) return;

  // Hide hero card once conversation begins
  if (state.messages.length === 0) {
    el.welcomeHero.style.display = 'none';
  }

  el.userInput.value = '';
  el.userInput.style.height = 'auto';

  appendUserMessage(query);
  state.messages.push({ role: 'user', text: query });

  // Show brief realistic typing indicator for local NLP inference
  state.isProcessing = true;
  const typingNode = appendTypingIndicator();
  scrollToBottom();

  setTimeout(() => {
    typingNode.remove();
    const response = analyzeLegalQuery(query, state.lang, state.activeDomainId);
    appendBotMessage(response);
    state.messages.push({ role: 'bot', response });
    state.isProcessing = false;
    scrollToBottom();
  }, 340);
}

function appendUserMessage(text) {
  const row = document.createElement('div');
  row.className = 'message-row user';
  const bubble = document.createElement('div');
  bubble.className = 'user-bubble';
  bubble.textContent = text;
  row.appendChild(bubble);
  el.chatMessages.appendChild(row);
  scrollToBottom();
}

function appendTypingIndicator() {
  const row = document.createElement('div');
  row.className = 'message-row bot';
  row.innerHTML = `
    <div class="bot-avatar" title="Legal Information Assistant" aria-label="Legal Information Assistant">⚖️</div>
    <div class="bot-card" style="max-width: 240px; padding: 12px 16px;">
      <div class="typing-dots" aria-label="Legal Information Assistant is analyzing Indian statutes">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  el.chatMessages.appendChild(row);
  return row;
}

function appendBotMessage(res) {
  const t = UI_TRANSLATIONS[state.lang] || UI_TRANSLATIONS.en;
  const row = document.createElement('div');
  row.className = 'message-row bot';

  const citationsHtml = res.citations
    .map(
      (c) =>
        `<span class="citation-badge ${c.style === 'green' ? 'green' : 'gold'}">📜 ${escapeHtml(
          c.label
        )}</span>`
    )
    .join('');

  const stepsHtml = res.steps
    .map(
      (step, idx) => `
      <li class="action-step">
        <span class="step-num">${idx + 1}</span>
        <span>${escapeHtml(step)}</span>
      </li>`
    )
    .join('');

  const followupsHtml = res.followups
    .map(
      (q) =>
        `<button type="button" class="followup-chip">${escapeHtml(q)}</button>`
    )
    .join('');

  const ipcMappingHtml = res.ipcMapping
    ? `<div class="ipc-bns-note"><strong>BNS / BNSS Transition:</strong> ${escapeHtml(
        res.ipcMapping
      )}</div>`
    : '';

  row.innerHTML = `
    <div class="bot-avatar" title="Legal Information Assistant" aria-label="Legal Information Assistant">⚖️</div>
    <article class="bot-card">
      <div class="bot-card-header">
        <div class="bot-meta-left">
          <span class="bot-sender-label">Legal Information Assistant</span>
          <span class="domain-pill">${escapeHtml(res.domainName)}</span>
          <span class="confidence-pill">NLP Match: ${res.confidence}%</span>
        </div>
        <button type="button" class="copy-btn">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
          </svg>
          <span>${escapeHtml(t.copyLabel)}</span>
        </button>
      </div>

      <h3 class="bot-topic-title">${escapeHtml(res.topicTitle)}</h3>

      <div>
        <div class="bot-section-label">${escapeHtml(t.summaryLabel)}</div>
        <div class="summary-box">${escapeHtml(res.summary)}</div>
      </div>

      <div>
        <div class="bot-section-label">${escapeHtml(t.citationsLabel)}</div>
        <div class="citations-wrap">${citationsHtml}</div>
      </div>

      ${ipcMappingHtml}

      <div>
        <div class="bot-section-label">${escapeHtml(t.actionGuideLabel)}</div>
        <ol class="action-list">${stepsHtml}</ol>
      </div>

      <div>
        <div class="bot-section-label">${escapeHtml(t.followupLabel)}</div>
        <div class="followup-row">${followupsHtml}</div>
      </div>
    </article>
  `;

  // Wire Copy Citation/Answer button
  const copyBtn = row.querySelector('.copy-btn');
  copyBtn.addEventListener('click', () => copyStructuredAnswer(res, t.copiedToast));

  // Wire Follow-up question chips
  row.querySelectorAll('.followup-chip').forEach((chip) => {
    chip.addEventListener('click', () => submitQuery(chip.textContent));
  });

  el.chatMessages.appendChild(row);
}

async function copyStructuredAnswer(res, toastMsg) {
  const citationText = res.citations.map((c) => `- ${c.label}`).join('\n');
  const stepsText = res.steps.map((s, i) => `${i + 1}. ${s}`).join('\n');
  const fullText = [
    `Legal Information Assistant — ${res.topicTitle} (${res.domainName})`,
    '',
    `Summary:\n${res.summary}`,
    '',
    `Applicable Statutes:\n${citationText}`,
    res.ipcMapping ? `\n${res.ipcMapping}` : '',
    '',
    `Citizen Action Guide:\n${stepsText}`,
    '',
    'Disclaimer: Legal awareness only — not formal legal counsel.'
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await navigator.clipboard.writeText(fullText);
    showToast(toastMsg);
  } catch {
    // Fallback copy method
    const temp = document.createElement('textarea');
    temp.value = fullText;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    temp.remove();
    showToast(toastMsg);
  }
}

function clearChat() {
  state.messages = [];
  state.activeDomainId = null;
  el.chatMessages.innerHTML = '';
  el.welcomeHero.style.display = 'block';
  document.querySelectorAll('.domain-btn').forEach((d) => d.classList.remove('active'));
  el.chatScrollArea.scrollTop = 0;
  showToast('Conversation cleared');
}

/* ==================== ACTS & STATUTES MODAL ==================== */
function renderActsTabs() {
  el.actsTabs.innerHTML = '';
  INDIAN_ACTS_DATA.forEach((act) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `acts-tab-btn ${act.id === state.activeActTabId ? 'active' : ''}`;
    btn.textContent = act.shortTitle;
    btn.addEventListener('click', () => {
      state.activeActTabId = act.id;
      renderActsTabs();
      renderActsContent();
    });
    el.actsTabs.appendChild(btn);
  });
}

function renderActsContent() {
  const act = INDIAN_ACTS_DATA.find((a) => a.id === state.activeActTabId) || INDIAN_ACTS_DATA[0];
  const filter = (el.actsSearchInput.value || '').trim().toLowerCase();

  const filteredSections = act.sections.filter((sec) => {
    if (!filter) return true;
    return (
      sec.code.toLowerCase().includes(filter) ||
      sec.title.toLowerCase().includes(filter) ||
      sec.summary.toLowerCase().includes(filter)
    );
  });

  const cardsHtml =
    filteredSections.length > 0
      ? filteredSections
          .map(
            (sec) => `
        <div class="statute-item">
          <div class="statute-item-head">
            <span class="statute-code">${escapeHtml(sec.code)}</span>
            <button type="button" class="statute-ask-link" data-sample-query="${escapeHtml(
              sec.sampleQuery
            )}">Ask Legal Information Assistant →</button>
          </div>
          <h4>${escapeHtml(sec.title)}</h4>
          <p>${escapeHtml(sec.summary)}</p>
        </div>`
          )
          .join('')
      : `<p style="color:#64748B;font-size:0.86rem;">No matching sections found in ${escapeHtml(
          act.shortTitle
        )} for "${escapeHtml(filter)}".</p>`;

  el.actsContent.innerHTML = `
    <div class="act-overview">
      <strong>${escapeHtml(act.fullTitle)}:</strong> ${escapeHtml(act.overview)}
    </div>
    <div class="statutes-list">${cardsHtml}</div>
  `;

  el.actsContent.querySelectorAll('[data-sample-query]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.getAttribute('data-sample-query');
      closeModal(el.actsModal);
      submitQuery(q);
    });
  });
}

function openModal(modalEl) {
  if (!modalEl) return;
  modalEl.hidden = false;
}

function closeModal(modalEl) {
  if (!modalEl) return;
  modalEl.hidden = true;
}

let toastTimer = null;
function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2600);
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    el.chatScrollArea.scrollTop = el.chatScrollArea.scrollHeight;
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

init();
