// Small, privacy-friendly interactions. The portfolio Q&A searches only this page.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false');
}));

// Manually maintained status date: change this line when you publish a new version.
document.getElementById('local-date').textContent = 'DEC 2026';
document.getElementById('year').textContent = new Date().getFullYear();

const filterButtons = [...document.querySelectorAll('.filter-button')];
const notes = [...document.querySelectorAll('.note-card')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  notes.forEach(note => note.hidden = filter !== 'all' && note.dataset.kind !== filter);
}));

const knowledge = [
  {keys:['alignlens','arena','preference','evaluation','human preference'], answer:'AlignLens is an end-to-end LLM evaluation and big-data analytics project. It analyses 57,477 Chatbot Arena comparisons using PySpark, Spark SQL, NLP feature engineering, and an interactive Streamlit dashboard. The cleaned dataset contains 57,268 comparisons. The analysis is observational, so it describes preference patterns rather than proving causality.', link:'https://github.com/krishi18/alignlens-llm-evaluation', label:'Open AlignLens repository'},
  {keys:['health','cardio','cardiovascular','pinn','medical','clinical','blood flow'], answer:'I am working on a physics-informed neural network for 1D cardiovascular blood-flow modelling. It uses reference area, velocity, and pressure waveforms together with conservation-based loss terms. Current baseline relative L2 errors are 0.999% for area, 4.626% for velocity, and 4.703% for flow. This is ongoing academic research, not a clinically deployed system.', link:'#work', label:'See the research project'},
  {keys:['impact','result','metric','90','25.6','experience','internship','work'], answer:'A few measured outcomes from my work: a 90% reduction in recurring reporting time in a business automation internship; a 25.6% improvement in model-evaluation metrics in document intelligence work; and a 2× increase in training throughput in model-optimization work. Each metric refers to its specific project context.', link:'#experience', label:'Explore internship experience'},
  {keys:['rag','retrieval','agent','agentic','llm','language model','generative'], answer:'My applied AI work includes LLM-based document intelligence, retrieval workflows, embeddings, structured outputs, prompt iteration, and model evaluation. I am particularly interested in making agentic systems dependable through clear tool boundaries, traceable evidence, failure handling, and systematic evaluation.', link:'#toolbox', label:'Explore my AI toolbox'},
  {keys:['data','pipeline','spark','pyspark','sql','analytics','dashboard','etl'], answer:'I have built Python and SQL data workflows, API integrations, relational data models, and analytics products. AlignLens is a good example: it combines ingestion, schema checks, conversation parsing, NLP feature engineering, Spark SQL analysis, and a Streamlit dashboard.', link:'#work', label:'See data projects'},
  {keys:['job trends','web app','fastapi','react','mysql'], answer:'The Job Trends Analytics Web Application combines Python ETL, a normalized MySQL schema, FastAPI, SQLAlchemy, and a React interface to explore job-market trends and skills.', link:'https://github.com/krishi18/job-trends/tree/main', label:'Open Job Trends on GitHub'},
  {keys:['skill','technology','stack','python','pytorch','tensorflow'], answer:'My main tools include Python, SQL, PyTorch, TensorFlow, scikit-learn, Hugging Face, LangChain, PySpark, Spark SQL, Databricks, MLflow, FastAPI, Docker, Azure ML, Power BI, Streamlit, and React. My depth varies by tool and project; the toolbox section shows how I have used them.', link:'#toolbox', label:'See the toolbox'}
];
function answerQuestion(question) {
  const q = question.toLowerCase();
  const hit = knowledge.map(item => ({item, score:item.keys.reduce((sum,key)=>sum+(q.includes(key)?1:0),0)})).sort((a,b)=>b.score-a.score)[0];
  if (!hit || hit.score === 0) return 'I don’t have a grounded answer to that on this page yet. Try asking about AlignLens, healthcare research, LLM/RAG work, data pipelines, or internship outcomes.';
  return `${hit.item.answer} <br><a href="${hit.item.link}" ${hit.item.link.startsWith('http')?'target="_blank" rel="noreferrer"':''}>${hit.item.label} ↗</a>`;
}
const askForm = document.getElementById('ask-form');
const askInput = document.getElementById('ask-input');
const askAnswer = document.getElementById('ask-answer');
askForm?.addEventListener('submit', event => {
  event.preventDefault();
  const question = askInput.value.trim();
  if (!question) return;
  askAnswer.innerHTML = answerQuestion(question);
});
document.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => {
  askInput.value = button.dataset.question;
  askAnswer.innerHTML = answerQuestion(askInput.value);
}));
