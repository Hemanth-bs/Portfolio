'use strict';

const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const themeColor = document.querySelector('meta[name="theme-color"]');
function applyTheme(theme) {
  root.dataset.theme = theme;
  const light = theme === 'light';
  themeIcon.textContent = light ? '☾' : '☀';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeColor.setAttribute('content', light ? '#f5f7fa' : '#0a101c');
}
applyTheme(root.dataset.theme || 'dark');
themeToggle.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('hb-theme', theme); } catch (_) { /* Theme still works without storage. */ }
});

const menu = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu(returnFocus = false) {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  menu.firstElementChild.textContent = '☰';
  if (returnFocus) menu.focus();
}
menu.addEventListener('click', () => {
  if (navigation.classList.contains('open')) { closeMenu(); return; }
  navigation.classList.add('open');
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Close navigation');
  menu.firstElementChild.textContent = '×';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && navigation.classList.contains('open')) closeMenu(true); });
document.addEventListener('click', e => { if (navigation.classList.contains('open') && !navigation.contains(e.target) && !menu.contains(e.target)) closeMenu(); });
window.matchMedia('(min-width: 801px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

const projectData = {
  fraud: {
    category: 'Backend development · Machine learning',
    title: 'FinFraudShield',
    summary: 'A financial fraud detection, prevention and risk analytics system combining a hybrid machine learning ensemble with behavioral analytics and explainability to produce context-aware risk decisions',
    details: [
      ['Problem', 'Binary fraud classification alone can overlook transaction behavior, risk severity and the need to explain decisions.'],
      ['System architecture', 'Transaction data → behavioral and graph feature engineering → six calibrated ML models → combined risk score → risk-aware action → administrator dashboard and explanation'],
      ['Model ensemble', 'Logistic Regression, Random Forest, XGBoost, LightGBM, Multi-Layer Perceptron and Isolation Forest contribute different perspectives to the hybrid model.'],
      ['Risk-aware decisions', 'The system uses four risk levels for approval, extra verification, rejection and containment. SHAP provides feature-level explanations of risk predictions.'],
      ['My contribution', 'Backend development, including API integration and supporting the application’s fraud and risk analytics workflow'],
      ['Research & evaluation', 'The co-authored ICETCS-2027 paper evaluates the framework using the PaySim dataset. The paper has been accepted; publication is pending.']
    ],
    stack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'LightGBM', 'FastAPI', 'PostgreSQL', 'SHAP', 'igraph'],
    links: [
      ['Backend repository', 'https://github.com/Hemanth-bs/FinancialFraudBackend'],
      ['Dashboard repository', 'https://github.com/Hemanth-bs/FinancialFraudFrontend'],
      ['Wallet repository', 'https://github.com/Hemanth-bs/FinancialFraudWalletFrontend']
    ]
  },
  talent: {
    category: 'Full-stack application · Generative AI',
    title: 'TalentLens AI',
    summary: 'An intelligent recruitment application that supports candidate and recruiter workflows, resume processing, job management and candidate-job matching',
    details: [
      ['Problem', 'Manual resume screening makes it difficult to compare a candidate’s skills with job requirements and provide constructive feedback consistently.'],
      ['Architecture', 'React interface → Node.js/Express backend and MongoDB → Python FastAPI AI service for matching and analysis'],
      ['Matching approach', 'Combines skill-based and keyword signals with semantic embeddings to assess candidate-job relevance'],
      ['LLM & RAG workflow', 'Retrieval and context-aware language-model analysis support resume evaluation and improvement suggestions.'],
      ['Application features', 'Candidate and recruiter workflows, job management, authentication, resume processing and match-score presentation']
    ],
    stack: ['React', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'MongoDB', 'REST APIs', 'Embeddings', 'RAG', 'LLMs'],
    links: [['Project repository', 'https://github.com/Hemanth-bs/TalentLens-AI']]
  },
  agri: {
    category: 'Deep learning · Computer vision',
    title: 'AgriCuLens',
    summary: 'An agricultural application that classifies crop leaf diseases from images using deep learning and integrates inference with multilingual assistance',
    details: [
      ['Problem', 'Crop leaf disease identification benefits from accessible image-based classification and understandable guidance.'],
      ['Vision models', 'Compares Convolutional Neural Network (CNN) and Vision Transformer (ViT) architectures for crop leaf disease classification'],
      ['Inference pipeline', 'Leaf image input → preprocessing → trained model inference → disease prediction → application response'],
      ['Application integration', 'Flask REST APIs connect the inference pipeline with a React interface and MongoDB-backed functionality.'],
      ['Advisory support', 'Chatbot and multilingual functionality help make the application accessible to users speaking regional languages.']
    ],
    stack: ['Python', 'CNN', 'Vision Transformer', 'Flask', 'React', 'MongoDB'],
    links: [['Backend repository', 'https://github.com/Hemanth-bs/Agriculens'], ['Frontend repository', 'https://github.com/Hemanth-bs/agriculens-frontend']]
  }
};

const dialog = document.querySelector('#project-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogCategory = document.querySelector('#dialog-category');
const dialogContent = document.querySelector('#dialog-content');
const dialogLinks = document.querySelector('#dialog-links');
const dialogClose = document.querySelector('#dialog-close');
let dialogTrigger = null;
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function section(title, content) {
  const node = el('section', '', 'dialog-section');
  node.append(el('h3', title), el('p', content));
  return node;
}
function openProject(key, trigger) {
  const data = projectData[key];
  if (!data) return;
  dialogTrigger = trigger;
  dialogTitle.textContent = data.title;
  dialogCategory.textContent = data.category;
  dialogContent.replaceChildren(section('Project overview', data.summary));
  data.details.forEach(([title, text]) => dialogContent.append(section(title, text)));
  const technologies = el('section', '', 'dialog-section');
  technologies.append(el('h3', 'Technologies used'));
  const tags = el('div', '', 'tags');
  data.stack.forEach(tech => tags.append(el('span', tech)));
  technologies.append(tags);
  dialogContent.append(technologies);
  dialogLinks.replaceChildren();
  data.links.forEach(([label, url], index) => {
    const link = el('a', `${label} ↗`, `button ${index === 0 ? 'primary' : 'secondary'} small`);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    dialogLinks.append(link);
  });
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialogClose.focus();
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project, button)));
dialogClose.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) { const rect = dialog.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { if (dialogTrigger) dialogTrigger.focus(); dialogTrigger = null; });
