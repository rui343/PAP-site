/*   Os dados de gestão ficam no navegador. As medições só são mostradas quando
   são recebidas de uma API configurada pelo utilizador. */
(() => {
  'use strict';

  const APK_DOWNLOAD_URL = 'https://github.com/rui343/PAP-site/releases/download/android-apk/maia.apk';
  const KEYS = {
    hives: 'maia.v1.hives', visits: 'maia.v1.visits', tasks: 'maia.v1.tasks',
    measurements: 'maia.v1.measurements', photos: 'maia.v1.photos', settings: 'maia.v1.settings',
    knowledgeQuiz: 'maia.v1.knowledgeQuiz', apiaries: 'maia.v1.apiaries',
    healthRecords: 'maia.v1.healthRecords', treatments: 'maia.v1.treatments', harvests: 'maia.v1.harvests'
  };
  const KNOWLEDGE_QUIZ = [
    { id: 'queen', prompt: 'Qual é a principal função da rainha numa colónia?', options: ['Recolher a maior parte do néctar', 'Pôr a maioria dos ovos', 'Construir todos os favos', 'Guardar o mel'], correct: 1, explanation: 'A rainha é a principal responsável pela postura de ovos da colónia.' },
    { id: 'workers', prompt: 'Como variam normalmente as tarefas das obreiras?', options: ['Todas fazem sempre a mesma tarefa', 'Só trabalham fora da colmeia', 'As tarefas podem mudar com a idade e as necessidades da colónia', 'As obreiras não cuidam da criação'], correct: 2, explanation: 'As obreiras podem passar por tarefas como limpeza, alimentação da criação, guarda e recolha.' },
    { id: 'drones', prompt: 'Qual é uma função dos zângãos?', options: ['Acasalar com rainhas virgens', 'Recolher pólen para a colónia', 'Pôr os ovos das obreiras', 'Produzir própolis'], correct: 0, explanation: 'A função reprodutiva dos zângãos é acasalar com rainhas virgens.' },
    { id: 'varroa', prompt: 'O que é a Varroa destructor?', options: ['Um fungo que ataca as flores', 'Uma espécie de abelha nativa', 'Uma bactéria do mel', 'Um ácaro parasita das abelhas e da criação'], correct: 3, explanation: 'A varroa é um ácaro parasita que afeta abelhas adultas e criação.' },
    { id: 'inspection', prompt: 'O que ajuda a tornar uma inspeção ao apiário mais útil?', options: ['Abrir todas as colmeias sem um objetivo', 'Observar e registar o estado de cada colónia', 'Mudar os quadros de todas as colmeias', 'Deixar material usado sem limpeza'], correct: 1, explanation: 'Observar e registar permite comparar visitas e acompanhar alterações.' },
    { id: 'swarming', prompt: 'O que representa a enxameação para uma colónia?', options: ['Uma forma natural de reprodução da colónia', 'A produção de mel de inverno', 'Uma doença causada por fungos', 'A substituição das obreiras por zângãos'], correct: 0, explanation: 'A enxameação é uma forma natural de reprodução das colónias de abelhas.' },
    { id: 'feeding', prompt: 'Se a colónia tiver poucas reservas, qual é uma abordagem prudente?', options: ['Dar sempre o mesmo alimento em qualquer época', 'Esperar até a colónia ficar sem alimento', 'Avaliar a situação e alimentar apenas se necessário, com alimento adequado', 'Colocar alimento junto dos quadros de mel para colheita'], correct: 2, explanation: 'A alimentação deve responder às necessidades da colónia e evitar contaminar mel destinado à colheita.' },
    { id: 'harvest', prompt: 'Que quadros são mais apropriados para colher como mel?', options: ['Quadros com muita criação aberta', 'Quadros com mel maduro, sem criação', 'Qualquer quadro, mesmo sem mel operculado', 'Quadros ainda vazios'], correct: 1, explanation: 'A colheita deve usar mel maduro e evitar quadros com criação; confirma sempre a maturação.' },
    { id: 'treatment', prompt: 'Ao ponderar um tratamento contra uma praga ou doença, o que deves fazer?', options: ['Usar qualquer produto disponível', 'Aumentar a dose para acelerar o efeito', 'Seguir as indicações do produto autorizado e aconselhamento técnico', 'Ignorar o período de segurança indicado'], correct: 2, explanation: 'Usa apenas produtos adequados e segue rigorosamente o rótulo e as orientações técnicas.' },
    { id: 'records', prompt: 'Porque é útil manter registos de visitas e intervenções?', options: ['Para substituir todas as inspeções', 'Para acompanhar a evolução e apoiar decisões de maneio', 'Para garantir uma quantidade fixa de mel', 'Para evitar observar as colmeias'], correct: 1, explanation: 'Os registos ajudam a comparar a evolução das colónias e a recordar intervenções.' }
  ];
  const MATERIAL_GUIDES = [
    { category: 'Proteção', title: 'Fato apícola com véu', summary: 'Protege o corpo e a cabeça durante o trabalho no apiário.', goodFor: 'Quem visita colmeias e precisa de proteção adequada.', advantages: ['Véu integrado reduz peças soltas.', 'Bolsos e fechos facilitam o trabalho.'], check: 'Confirma o tamanho, a ventilação, a visibilidade do véu e se as extremidades fecham bem.', opinion: 'Ajuste confortável e boa visibilidade costumam valer mais do que escolher apenas pela aparência.' },
    { category: 'Proteção', title: 'Luvas de apicultura', summary: 'Ajudam a proteger as mãos durante a manipulação dos quadros.', goodFor: 'Apicultores que preferem proteção adicional nas mãos.', advantages: ['Punho comprido protege a zona do pulso.', 'Alguns modelos permitem lavar ou substituir partes.'], check: 'Verifica o ajuste dos dedos e se consegues segurar o quadro com firmeza.', opinion: 'Luvas demasiado grossas podem dificultar movimentos pequenos; experimenta o ajuste antes de comprar.' },
    { category: 'Maneio', title: 'Fumigador', summary: 'Produz fumo para apoiar o maneio durante a inspeção.', goodFor: 'Visitas em que o apicultor já sabe usar este equipamento com segurança.', advantages: ['Um modelo robusto pode durar muitas épocas.', 'Peças substituíveis prolongam a utilização.'], check: 'Avalia a estabilidade, o fole, a proteção térmica e a disponibilidade de peças.', opinion: 'É preferível escolher um modelo simples de manter e aprender a utilizá-lo com segurança.' },
    { category: 'Maneio', title: 'Formão apícola', summary: 'Ajuda a separar componentes e a soltar quadros colados com própolis.', goodFor: 'Praticamente todas as visitas de inspeção.', advantages: ['Pequeno e fácil de transportar.', 'Aço resistente pode servir para várias tarefas.'], check: 'Confirma o peso, a pega, a resistência à ferrugem e o formato que se adapta à tua mão.', opinion: 'Uma ferramenta simples e confortável tende a ser mais útil do que um conjunto grande de acessórios.' },
    { category: 'Maneio', title: 'Escova para abelhas', summary: 'Permite afastar abelhas dos quadros com cuidado.', goodFor: 'Apicultores que precisam de limpar suavemente a superfície de um quadro.', advantages: ['Leve e fácil de guardar.', 'Pode ser lavada entre utilizações.'], check: 'Procura cerdas macias, bem fixas e uma pega fácil de limpar.', opinion: 'Cerdas suaves e boa higiene são os critérios principais; evita usar força sobre as abelhas.' },
    { category: 'Colmeia', title: 'Caixas e quadros', summary: 'Formam a estrutura da colmeia e suportam os quadros.', goodFor: 'Quem vai montar ou ampliar um apiário.', advantages: ['Componentes compatíveis tornam a substituição mais simples.', 'Peças padronizadas facilitam futuras compras.'], check: 'Confirma medidas, modelo, material, acabamento e compatibilidade entre caixa, fundo, tampa e quadros.', opinion: 'Antes de comprar várias unidades, confirma o modelo usado no apiário para evitar peças incompatíveis.' },
    { category: 'Colmeia', title: 'Alimentador', summary: 'Recipiente usado para disponibilizar alimento suplementar quando necessário.', goodFor: 'Apicultores que já avaliaram a necessidade e sabem que tipo de alimentador se adapta à colmeia.', advantages: ['Modelos internos e externos servem disposições diferentes.', 'A limpeza simples ajuda a manter a higiene.'], check: 'Confirma compatibilidade, capacidade, facilidade de limpeza e se reduz derrames ou acesso de pilhadores.', opinion: 'A compatibilidade com a colmeia e a facilidade de limpeza são mais importantes do que a capacidade máxima.' },
    { category: 'Colheita', title: 'Extrator de mel', summary: 'Extrai o mel dos quadros por rotação.', goodFor: 'Apiários que já fazem colheitas e precisam de processar quadros.', advantages: ['O modelo manual dispensa alimentação elétrica.', 'Um modelo motorizado pode reduzir esforço em volumes maiores.'], check: 'Compara número e tamanho dos quadros, tipo de extração, estabilidade, limpeza e peças de substituição.', opinion: 'Escolhe pela dimensão real das colheitas e pelos quadros que usas; capacidade extra pode significar custo e espaço sem necessidade.' },
    { category: 'Colheita', title: 'Garfo ou faca de desopercular', summary: 'Remove a camada de cera que cobre as células antes da extração.', goodFor: 'Preparar quadros de mel para o extrator.', advantages: ['O garfo é simples de usar em áreas irregulares.', 'A faca pode acelerar o trabalho em certas rotinas.'], check: 'Observa ergonomia, facilidade de limpeza, segurança do manuseamento e compatibilidade com a tua rotina.', opinion: 'Para começar, um utensílio fácil de controlar e limpar costuma ser a escolha mais prática.' },
    { category: 'Tecnologia', title: 'Balança para colmeia', summary: 'Acompanha variações de peso ao longo do tempo.', goodFor: 'Apicultores que querem observar tendências e conseguem manter a balança instalada.', advantages: ['Ajuda a comparar períodos.', 'Pode reduzir deslocações quando os dados são transmitidos à distância.'], check: 'Verifica carga suportada, resistência à chuva, autonomia, precisão indicada e exportação dos dados.', opinion: 'Confirma primeiro como vais consultar e guardar as leituras; uma balança sem histórico útil pode não compensar.' },
    { category: 'Tecnologia', title: 'Sensores de temperatura e humidade', summary: 'Registam condições em pontos definidos da colmeia ou do apiário.', goodFor: 'Quem pretende acompanhar tendências com sensores instalados de forma consistente.', advantages: ['Permitem observar alterações ao longo do tempo.', 'Alguns modelos enviam dados para uma aplicação.'], check: 'Confirma autonomia, alcance da ligação, resistência ambiental, exportação e compatibilidade com a MAIA.', opinion: 'Dá prioridade a dados acessíveis e a sensores fáceis de manter; confirma que a instalação mede o ponto que realmente te interessa.' }
  ];
  const ICONS = {
    home: '<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3V10Z"/>',
    dashboard: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
    hive: '<path d="m12 3 7 4v8l-7 4-7-4V7l7-4Z"/><path d="M8 9h8M8 12h8M8 15h8"/>',
    sensor: '<path d="M14 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0Z"/><path d="M12 12v6"/>',
    task: '<path d="M9 5h11M9 12h11M9 19h11"/><path d="m3 5 1 1 2-2M3 12l1 1 2-2M3 19l1 1 2-2"/>',
    camera: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="m8 6 1.5-2h5L16 6"/><circle cx="12" cy="13" r="3.5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/>',
    visit: '<path d="M8 3v4M16 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z"/><path d="m8 14 2 2 5-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
    temp: '<path d="M14 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0Z"/>',
    drop: '<path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11Z"/>',
    weight: '<path d="M5 8h14l2 12H3L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0M12 12l2 3"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/>',
    export: '<path d="M12 3v12m0-12 4 4m-4-4L8 7M4 14v6h16v-6"/>',
    download: '<path d="M12 3v12m0 0 5-5m-5 5-5-5M4 17v4h16v-4"/>',
    edit: '<path d="m4 16.5-.8 4.3 4.3-.8L19.8 7.7a2.5 2.5 0 0 0-3.5-3.5L4 16.5Z"/><path d="m14.5 6.5 3 3"/>',
    trash: '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
    bee: '<path d="M8 10c-2-2-4-1-4 1s2 3 4 2M16 10c2-2 4-1 4 1s-2 3-4 2"/><ellipse cx="12" cy="12" rx="4.5" ry="5.5"/><path d="M9 10h6M8 15l-2 2m10-2 2 2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8m-8 4h8"/>',
    profile: '<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>'
  };

  const readJSON = (key, fallback) => {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch { return fallback; }
  };
  const data = {
    hives: readJSON(KEYS.hives, []), visits: readJSON(KEYS.visits, []), tasks: readJSON(KEYS.tasks, []),
    measurements: readJSON(KEYS.measurements, []), photos: readJSON(KEYS.photos, []),
    apiaries: readJSON(KEYS.apiaries, []), healthRecords: readJSON(KEYS.healthRecords, []),
    treatments: readJSON(KEYS.treatments, []), harvests: readJSON(KEYS.harvests, []),
    settings: { theme: 'light', pollSeconds: 30, thresholds: {}, ipmaLocation: '', ...readJSON(KEYS.settings, {}) }
  };
  const measurementsStorageKey = () => {
    const userId = window.MAIAFirebase?.getCurrentUser?.()?.uid;
    return userId ? `${KEYS.measurements}.${userId}` : KEYS.measurements;
  };
  let view = 'home';
  let selectedHive = null;
  let selectedArticleId = null;
  let lastKnowledgeArticleId = null;
  let chatHistory = [];
  let chatBusy = false;
  let knowledgeQuery = '';
  let knowledgeCategory = 'Todas';
  let knowledgeSection = 'guides';
  let materialQuery = '';
  let materialCategory = 'Todos';
  let beekeeperProfile = {};
  let knowledgeQuizResult = null;
  let knowledgeQuizStarted = false;
  let knowledgeQuizSubmitted = false;
  let pollTimer = null;
  let sensorState = 'unconfigured';
  let cameraState = 'unconfigured';
  let toastTimer = null;
  let activeFirebaseUserId = null;
  let entryRequested = false;
  let hadSignedInSession = false;
  let deferredInstallPrompt = null;
  let mobileNavOpen = false;
  let ipmaCatalogPromise = null;
  let ipmaRequestId = 0;
  const ipmaForecastCache = new Map();

  const persist = () => {
    localStorage.setItem(KEYS.hives, JSON.stringify(data.hives));
    localStorage.setItem(KEYS.visits, JSON.stringify(data.visits));
    localStorage.setItem(KEYS.tasks, JSON.stringify(data.tasks));
    localStorage.setItem(measurementsStorageKey(), JSON.stringify(data.measurements));
    localStorage.setItem(KEYS.photos, JSON.stringify(data.photos));
    localStorage.setItem(KEYS.apiaries, JSON.stringify(data.apiaries));
    localStorage.setItem(KEYS.healthRecords, JSON.stringify(data.healthRecords));
    localStorage.setItem(KEYS.treatments, JSON.stringify(data.treatments));
    localStorage.setItem(KEYS.harvests, JSON.stringify(data.harvests));
    localStorage.setItem(KEYS.settings, JSON.stringify(data.settings));
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const uid = () => crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const today = () => new Date().toISOString().slice(0, 10);
  const parseDate = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value || '')) ? new Date(`${value}T12:00:00`) : new Date(value);
  const fmtDate = (value, options = { day: '2-digit', month: 'short', year: 'numeric' }) => {
    if (!value) return '—'; const d = parseDate(value); return Number.isNaN(d.getTime()) ? esc(value) : d.toLocaleDateString('pt-PT', options);
  };
  const fmtDateTime = value => {
    if (!value) return '—'; const d = new Date(value); return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString('pt-PT', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };
  const num = (value, digits = 1) => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value)) ? Number(value).toLocaleString('pt-PT', { maximumFractionDigits: digits }) : '—';
  const setTheme = theme => {
    data.settings.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = data.settings.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', data.settings.theme === 'dark' ? '#101b16' : '#f6f7f3');
    persist();
  };
  function updateChatDisclosure() {
    const disclosure = document.querySelector('#chat-disclaimer');
    if (!disclosure) return;
    disclosure.textContent = data.settings.assistantUrl
      ? 'Perguntas e últimas mensagens enviadas ao serviço configurado · confirma respostas técnicas.'
      : 'Base local da MAIA · liga um serviço de IA em Definições para perguntas mais amplas.';
  }
  const notify = message => {
    const toast = document.querySelector('#toast'); toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  };
  const average = values => {
    const valid = values.map(Number).filter(Number.isFinite);
    return valid.length ? valid.reduce((a, b) => a + b, 0) / valid.length : null;
  };
  const sensorValues = record => {
    if (!record) return { t11: [], h11: [], tAll: [], hAll: [], weight: null };
    const valid = value => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value));
    const t11 = [record.dht11_1?.temperature, record.dht11_2?.temperature].filter(valid).map(Number);
    const h11 = [record.dht11_1?.humidity, record.dht11_2?.humidity].filter(valid).map(Number);
    const temps = [...t11, record.dht22?.temperature].filter(valid).map(Number);
    const hums = [...h11, record.dht22?.humidity].filter(valid).map(Number);
    return { t11, h11, tAll: temps, hAll: hums, weight: valid(record.weightKg) ? Number(record.weightKg) : null };
  };
  const sortedMeasurements = records => [...records].sort((a, b) => new Date(a.measuredAt) - new Date(b.measuredAt));
  const latestMeasurements = () => {
    const byHive = new Map();
    for (const m of sortedMeasurements(data.measurements)) byHive.set(m.hiveId, m);
    return [...byHive.values()];
  };
  const hiveFor = id => data.hives.find(h => h.identifier === id || h.id === id);
  const apiaryFor = id => data.apiaries.find(a => a.id === id);
  const apiaryLabel = id => apiaryFor(id)?.name || 'Sem apiário atribuído';
  const hiveLabel = id => hiveFor(id)?.identifier || id || 'Sem colmeia associada';
  const activities = () => [
    ...data.visits.map(v => ({ type: 'Visita', title: v.type || 'Visita', text: v.notes, hiveId: v.hiveId, date: v.date })),
    ...data.tasks.map(t => ({ type: t.done ? 'Tarefa concluída' : 'Tarefa', title: t.title, text: t.done ? 'Concluída' : 'Por concluir', hiveId: t.hiveId, date: t.dueDate })),
    ...data.healthRecords.map(r => ({ type: 'Saúde da colónia', title: `Observação · ${r.strength || 'estado não avaliado'}`, text: r.notes, hiveId: r.hiveId, date: r.date })),
    ...data.treatments.map(r => ({ type: 'Intervenção', title: r.type, text: r.product, hiveId: r.hiveId, date: r.startDate })),
    ...data.harvests.map(r => ({ type: 'Colheita', title: r.product, text: `${num(r.kg, 2)} kg`, hiveId: r.hiveId, date: r.date }))
  ].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

  async function getIpmaJson(url) {
    const response = await fetch(url, { cache: 'no-store', headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`O IPMA respondeu com o estado ${response.status}.`);
    return response.json();
  }

  async function loadIpmaForecast(force = false) {
    const select = document.querySelector('#ipma-place');
    const status = document.querySelector('#ipma-status');
    const forecastRoot = document.querySelector('#ipma-forecast');
    const updated = document.querySelector('#ipma-updated');
    if (!select || !status || !forecastRoot) return;

    const requestId = ++ipmaRequestId;
    status.textContent = 'A carregar localidades do IPMA…';
    if (updated) updated.textContent = '';

    try {
      if (!ipmaCatalogPromise) {
        ipmaCatalogPromise = Promise.all([
          getIpmaJson('https://api.ipma.pt/open-data/distrits-islands.json'),
          getIpmaJson('https://api.ipma.pt/open-data/weather-type-classe.json')
        ]).then(([locationsResponse, typesResponse]) => {
          const places = (locationsResponse.data || [])
            .filter(place => place.globalIdLocal && place.local)
            .sort((a, b) => a.local.localeCompare(b.local, 'pt-PT'));
          const weatherTypes = new Map((typesResponse.data || [])
            .map(item => [Number(item.idWeatherType), item.descWeatherTypePT]));
          if (!places.length) throw new Error('A lista de localidades está vazia.');
          return { places, weatherTypes };
        }).catch(error => {
          ipmaCatalogPromise = null;
          throw error;
        });
      }

      const catalog = await ipmaCatalogPromise;
      if (requestId !== ipmaRequestId || !document.querySelector('#ipma-place')) return;

      const savedLocation = String(data.settings.ipmaLocation || '');
      select.innerHTML = `<option value="">Escolhe a localidade do apiário…</option>${catalog.places.map(place => `<option value="${Number(place.globalIdLocal)}">${esc(place.local)}</option>`).join('')}`;
      select.disabled = false;
      if (catalog.places.some(place => String(place.globalIdLocal) === savedLocation)) select.value = savedLocation;

      const place = catalog.places.find(item => String(item.globalIdLocal) === select.value);
      if (!place) {
        status.textContent = 'Escolhe a localidade mais próxima do apiário para consultar a previsão.';
        forecastRoot.innerHTML = '';
        return;
      }

      status.textContent = `A consultar a previsão para ${place.local}…`;
      const placeId = String(place.globalIdLocal);
      const cached = ipmaForecastCache.get(placeId);
      let forecast;
      if (!force && cached && cached.expiresAt > Date.now()) {
        forecast = cached.data;
      } else {
        forecast = await getIpmaJson(`https://api.ipma.pt/open-data/forecast/meteorology/cities/daily/${Number(place.globalIdLocal)}.json`);
        ipmaForecastCache.set(placeId, { data: forecast, expiresAt: Date.now() + 15 * 60 * 1000 });
      }
      if (requestId !== ipmaRequestId) return;

      const days = (forecast.data || []).slice()
        .sort((a, b) => String(a.forecastDate).localeCompare(String(b.forecastDate)))
        .slice(0, 5);
      if (!days.length) throw new Error('A previsão não está disponível.');

      forecastRoot.innerHTML = days.map(day => {
        const date = new Date(`${day.forecastDate}T12:00:00`);
        const dateLabel = Number.isNaN(date.getTime())
          ? day.forecastDate
          : date.toLocaleDateString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short' });
        const min = day.tMin == null ? '—' : `${num(day.tMin, 0)}°`;
        const max = day.tMax == null ? '—' : `${num(day.tMax, 0)}°`;
        const weatherName = catalog.weatherTypes.get(Number(day.idWeatherType)) || 'Sem descrição';
        const rain = day.precipitaProb ?? day.probPrecipita;
        const rainLabel = rain == null || !Number.isFinite(Number(rain)) ? '—' : `${num(rain, 0)}%`;
        return `<article class="ipma-day"><p class="ipma-day-date">${esc(dateLabel)}</p><strong class="ipma-day-temp">${esc(min)} <span>/</span> ${esc(max)}</strong><p class="ipma-day-description">${esc(weatherName)}</p><small>Probabilidade de chuva: ${esc(rainLabel)}</small><small>Vento: ${esc(day.predWindDir || '—')}</small></article>`;
      }).join('');

      status.textContent = `Previsão diária do IPMA para ${place.local}.`;
      if (updated && forecast.dataUpdate) {
        const updateDate = new Date(forecast.dataUpdate);
        updated.textContent = Number.isNaN(updateDate.getTime())
          ? ''
          : ` · Atualizada ${updateDate.toLocaleString('pt-PT', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}`;
      }
    } catch (error) {
      if (requestId !== ipmaRequestId) return;
      status.textContent = 'Não foi possível obter dados do IPMA neste momento. Verifica a ligação e tenta atualizar.';
      forecastRoot.innerHTML = '';
    }
  }

  function renderIpmaWidget() {
    return `<details class="card ipma-widget" id="ipma-panel" aria-labelledby="ipma-heading">
      <summary class="ipma-summary"><span class="quick-link-icon">${icon('pin')}</span><span><strong id="ipma-heading">Previsão do IPMA</strong><small>Tempo perto do apiário · abre para consultar</small></span><span class="ipma-summary-action">Ver previsão <i></i></span></summary>
      <div class="ipma-content"><div class="ipma-head"><div><p class="eyebrow">Previsão meteorológica</p><h2>Tempo perto do apiário</h2><p>Previsão oficial do IPMA para a localidade que escolheres.</p></div>
        <div class="ipma-controls"><label for="ipma-place">Localidade do apiário<select id="ipma-place" disabled><option value="">A carregar localidades…</option></select></label><button class="button small" type="button" data-action="ipma-refresh">Atualizar</button></div>
      </div>
      <p class="ipma-status" id="ipma-status" role="status" aria-live="polite">A carregar dados meteorológicos…</p>
      <div class="ipma-forecast" id="ipma-forecast"></div>
      <p class="ipma-source">Fonte: <a href="https://api.ipma.pt/open-data/" target="_blank" rel="noopener noreferrer">IPMA</a> · Previsão diária para ajudar a planear o trabalho; não substitui as medições dentro da colmeia.<span id="ipma-updated"></span></p></div>
    </details>`;
  }

  function logo() {
    return `<a class="brand" href="#" data-view="home" aria-label="MAIA, página inicial"><span class="brand-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m12 2.8 7.8 4.5v9L12 20.8l-7.8-4.5v-9L12 2.8Z"/><path d="m8.5 9.2 3.5-2 3.5 2v4l-3.5 2-3.5-2v-4Z" fill="currentColor"/></svg></span><span>MAIA</span></a>`;
  }
  const navItems = [
    ['dashboard', 'Painel principal', 'dashboard'], ['apiaries', 'Apiários e mapa', 'pin'], ['hives', 'Colmeias', 'hive'], ['monitoring', 'Monitorização', 'sensor'],
    ['activities', 'Visitas e tarefas', 'task'], ['camera', 'Câmara e imagens', 'camera'], ['knowledge', 'Biblioteca apícola', 'book'],
    ['harvests', 'Colheitas', 'weight'], ['alerts', 'Alertas', 'task'], ['reports', 'Relatórios', 'export'], ['profile', 'Perfil do apicultor', 'profile'], ['settings', 'Definições', 'settings']
  ];
  const navGroups = [
    { label: 'Apiário', ids: ['apiaries', 'hives'] },
    { label: 'Acompanhamento', ids: ['monitoring', 'alerts', 'camera'] },
    { label: 'Registos', ids: ['activities', 'harvests', 'reports'] },
    { label: 'Conta', ids: ['profile', 'settings'] }
  ];
  const isNavItemActive = id => view === id || (view === 'hive-detail' && id === 'hives') || (view === 'knowledge-article' && id === 'knowledge');
  function renderSideLink(item) {
    const [id, label, ico] = item;
    return `<button class="side-link ${isNavItemActive(id) ? 'active' : ''}" data-view="${id}" ${isNavItemActive(id) ? 'aria-current="page"' : ''}>${icon(ico)}<span>${label}</span></button>`;
  }
  function renderSidebarNav() {
    const dashboard = navItems.find(([id]) => id === 'dashboard');
    const knowledge = navItems.find(([id]) => id === 'knowledge');
    return `${renderSideLink(dashboard)}<nav class="sidebar-nav" aria-label="Navegação do apicultor">
      ${navGroups.map(group => {
        const items = navItems.filter(([id]) => group.ids.includes(id));
        const active = items.some(([id]) => isNavItemActive(id));
        return `<details class="nav-group" name="maia-navigation" ${active ? 'open' : ''}><summary class="nav-group-title ${active ? 'active' : ''}"><span>${group.label}</span></summary><div class="nav-group-links">${items.map(renderSideLink).join('')}</div></details>`;
      }).join('')}
      <div class="nav-standalone">${renderSideLink(knowledge)}</div>
    </nav>`;
  }
  function renderTopbar() {
    const topbar = document.querySelector('#topbar');
    if (view === 'home') {
      topbar.innerHTML = `<div class="topbar-inner">${logo()}<nav class="top-nav" id="top-nav"><a href="#funcionalidades">Funcionalidades</a><a href="#sobre">Sobre a MAIA</a></nav><div class="top-tools"><button class="icon-button" data-action="theme-toggle" aria-label="Alternar tema">${icon(data.settings.theme === 'dark' ? 'sun' : 'moon')}</button><button class="button primary" data-action="show-auth">Entrar ${icon('arrow')}</button><button class="icon-button menu-button" data-action="menu" aria-label="Abrir menu">☰</button></div></div>`;
    } else {
      topbar.innerHTML = `<div class="topbar-inner">${logo()}<div class="top-tools"><button class="icon-button" data-action="theme-toggle" aria-label="Alternar tema">${icon(data.settings.theme === 'dark' ? 'sun' : 'moon')}</button></div></div>`;
    }
    const account = window.MAIAFirebase?.getCurrentUser?.();
    if (account && view !== 'home') topbar.querySelector('.top-tools')?.insertAdjacentHTML('beforeend', `<span class="account-email" title="Conta Firebase">${esc(account.email || 'Conta MAIA')}</span><button class="button small" data-action="logout">Sair</button>`);
  }
  function renderHome() {
    return `<div class="landing">
      <section class="landing-hero" id="sobre">
        <div class="landing-copy"><p class="eyebrow">Plataforma inteligente de gestão e monitorização de apiários</p><h1>Mais cuidado com as colmeias.<br><span>Mais visão do apiário.</span></h1><p>A MAIA reúne num só lugar as medições ambientais, o peso das colmeias, as imagens e o trabalho diário do apicultor.</p><div class="landing-actions"><button class="button primary" data-action="show-auth">Entrar ${icon('arrow')}</button><a class="button outline" href="#funcionalidades">Conhecer funcionalidades</a><a class="button outline" href="${APK_DOWNLOAD_URL}">${icon('download')} Descarregar APK</a></div><p class="landing-meta">Aplicação Android · requer ligação à Internet</p></div>
        <div class="apiary-art" role="img" aria-label="Ilustração de apiário entre árvores e colmeias"><svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#b7d4a8"/><stop offset="1" stop-color="#e8d797"/></linearGradient><linearGradient id="hill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7eae75"/><stop offset="1" stop-color="#426f4d"/></linearGradient></defs><rect x="8" y="12" width="584" height="374" rx="30" fill="url(#sky)"/><circle cx="475" cy="86" r="43" fill="#f5d679" opacity=".96"/><path d="M9 221c92-56 169-41 251 2 87-45 203-60 332-4v137H9V221Z" fill="#8cb580"/><path d="M9 263c110-46 213-10 293 14 95-39 194-33 290-5v104H9V263Z" fill="url(#hill)"/><path d="M55 274c22-92 78-125 123-134-4 67-38 123-123 134Z" fill="#315e43"/><path d="M68 257c26-64 57-91 98-112M529 267c-11-86-54-129-92-152 0 69 26 125 92 152Z" fill="#315e43"/><path d="M500 249c-16-69-44-104-77-133" stroke="#d4d3a1" stroke-width="5" fill="none"/><g transform="translate(205 174)"><path d="M17 53h130v102H17z" fill="#d49b3d"/><path d="M9 48h146v17H9zM16 79h132v13H16zM16 108h132v13H16z" fill="#f0c56a" stroke="#9b6726" stroke-width="3"/><path d="M50 155v20m64-20v20" stroke="#684a27" stroke-width="8" stroke-linecap="round"/><path d="M65 133h34v22H65z" fill="#704b28"/><path d="M72 142h20" stroke="#e2b75a" stroke-width="3"/></g><g transform="translate(374 218) scale(.68)"><path d="M17 53h130v102H17z" fill="#d49b3d"/><path d="M9 48h146v17H9zM16 79h132v13H16zM16 108h132v13H16z" fill="#f0c56a" stroke="#9b6726" stroke-width="3"/><path d="M50 155v20m64-20v20" stroke="#684a27" stroke-width="8" stroke-linecap="round"/><path d="M65 133h34v22H65z" fill="#704b28"/></g><g transform="translate(96 102)"><ellipse cx="18" cy="14" rx="10" ry="7" fill="#fff5d8" opacity=".9"/><ellipse cx="35" cy="14" rx="10" ry="7" fill="#fff5d8" opacity=".9"/><ellipse cx="27" cy="18" rx="13" ry="9" fill="#252f24"/><path d="M21 11v14m12-14v14" stroke="#edb745" stroke-width="4"/><path d="m27 8 4-6m-4 6-5-6" stroke="#252f24" stroke-width="2" stroke-linecap="round"/></g><g fill="#f4db8d"><circle cx="179" cy="300" r="4"/><circle cx="167" cy="316" r="3"/><circle cx="455" cy="303" r="4"/><circle cx="433" cy="323" r="3"/><circle cx="300" cy="279" r="3"/></g><rect x="8" y="12" width="584" height="374" rx="30" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/></svg></div>
      </section>
      <section class="feature-section" id="funcionalidades"><div class="view-width"><p class="eyebrow">Uma visão completa do apiário</p><h2>As ferramentas do apicultor, ligadas entre si.</h2><p class="section-intro">Organiza a informação das colmeias, acompanha sensores e mantém o registo do trabalho realizado. O painel não inventa medições: os valores aparecem quando a fonte real estiver ligada.</p><div class="feature-grid">
        <article class="feature-card"><span class="stat-icon">${icon('sensor')}</span><h3>Monitorização</h3><p>Temperatura, humidade e peso, com médias e evolução histórica.</p></article>
        <article class="feature-card"><span class="stat-icon amber">${icon('hive')}</span><h3>Gestão de colmeias</h3><p>Identificação, localização, instalação, medições e histórico individual.</p></article>
        <article class="feature-card"><span class="stat-icon">${icon('task')}</span><h3>Visitas e tarefas</h3><p>Regista observações, intervenções e próximos trabalhos no apiário.</p></article>
        <article class="feature-card"><span class="stat-icon amber">${icon('camera')}</span><h3>Câmara e imagens</h3><p>Área para stream do ESP32-CAM e arquivo de fotografias associado a colmeias.</p></article>
      </div></div></section>
      <footer class="landing-bottom"><strong>MAIA</strong><span>Plataforma Inteligente de Gestão e Monitorização de Apiários · PAP</span><span>Dados locais neste navegador</span></footer>
    </div>`;
  }

  function pageHead(title, subtitle, action = '') {
    return `<div class="page-head"><div><p class="eyebrow">MAIA · Apiário</p><h1>${title}</h1><p>${subtitle}</p></div>${action}</div>`;
  }
  function panelShell(content) {
    return `<div class="app-layout"><aside class="sidebar ${mobileNavOpen ? 'open' : ''}"><p class="sidebar-label">Menu principal</p><button class="sidebar-menu-toggle" data-action="sidebar-toggle" aria-expanded="${mobileNavOpen}" aria-controls="sidebar-navigation"><span>☰</span><span>Navegação</span>${icon('arrow', 'sidebar-toggle-arrow')}</button><div id="sidebar-navigation" class="sidebar-navigation">${renderSidebarNav()}<div class="side-note"><strong>${sensorState === 'connected' ? 'Sensores ligados' : 'Fontes por configurar'}</strong>${sensorState === 'connected' ? 'A receber medições da API.' : 'As leituras reais aparecem após configurar uma fonte.'}</div></div></aside><section class="view"><div class="view-width">${content}</div></section></div>`;
  }
  function statCard(label, value, note, iconName, amber = false) {
    return `<article class="card stat-card"><div class="stat-head"><span>${label}</span><span class="stat-icon ${amber ? 'amber' : ''}">${icon(iconName)}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${note}</div></article>`;
  }
  function latestReadingRows(records, limit = 6) {
    const rows = [...records].sort((a, b) => new Date(b.measuredAt) - new Date(a.measuredAt)).slice(0, limit);
    if (!rows.length) return `<div class="empty-state"><div><strong>Sem medições recebidas</strong>Configura a API dos sensores nas definições para começar a criar histórico.</div></div>`;
    return `<div class="table-wrap"><table><thead><tr><th>Data e hora</th><th>Colmeia</th><th>Temp. média</th><th>Humidade média</th><th>Peso</th></tr></thead><tbody>${rows.map(r => { const v = sensorValues(r); return `<tr><td>${fmtDateTime(r.measuredAt)}</td><td>${esc(hiveLabel(r.hiveId))}</td><td>${num(average(v.tAll))}${v.tAll.length ? ' °C' : '—'}</td><td>${num(average(v.hAll))}${v.hAll.length ? ' %' : '—'}</td><td>${v.weight == null ? '—' : `${num(v.weight)} kg`}</td></tr>`; }).join('')}</tbody></table></div>`;
  }
  function chartSvg(records, field, color = '#5a9b6e') {
    const points = records.map(r => {
      const v = sensorValues(r);
      return { date: r.measuredAt, value: field === 'temperature' ? average(v.tAll) : field === 'humidity' ? average(v.hAll) : v.weight };
    }).filter(p => Number.isFinite(p.value)).slice(-18);
    if (!points.length) return `<div class="chart-empty">Ainda não existem medições reais para este gráfico.</div>`;
    const width = 600, height = 155, left = 32, right = 12, top = 12, bottom = 25;
    const vals = points.map(p => p.value), lo = Math.min(...vals), hi = Math.max(...vals), range = hi - lo || Math.max(1, Math.abs(hi) * .1);
    const coords = points.map((p, i) => ({ x: left + (points.length === 1 ? (width - left - right) / 2 : i * (width - left - right) / (points.length - 1)), y: top + (hi - p.value) * (height - top - bottom) / range }));
    const line = coords.map(p => `${p.x},${p.y}`).join(' ');
    const area = `${coords[0].x},${height - bottom} ${line} ${coords.at(-1).x},${height - bottom}`;
    const grad = `g-${field}-${Math.random().toString(36).slice(2, 7)}`;
    return `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Gráfico de ${field}"><defs><linearGradient id="${grad}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".45"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs><path class="grid-line" d="M${left} ${top + 25}H${width-right}M${left} ${top + 70}H${width-right}M${left} ${top + 115}H${width-right}"/><text x="1" y="${top + 5}">${num(hi)}</text><text x="1" y="${height-bottom}">${num(lo)}</text><polygon points="${area}" fill="url(#${grad})"/><polyline points="${line}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${coords.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="3.3" fill="var(--surface)" stroke="${color}" stroke-width="2"><title>${fmtDateTime(points[i].date)} · ${num(points[i].value)}</title></circle>`).join('')}<text x="${left}" y="${height-4}">${fmtDate(points[0].date, { day: '2-digit', month: 'short' })}</text><text x="${width-right-50}" y="${height-4}">${fmtDate(points.at(-1).date, { day: '2-digit', month: 'short' })}</text></svg>`;
  }
  function chartCard(title, sub, records, field) {
    return `<article class="card chart-card"><h3>${title}</h3><p class="chart-sub">${sub}</p>${chartSvg(records, field)}</article>`;
  }
  function currentAlerts() {
    const thresholds = data.settings.thresholds || {};
    const limits = Object.entries(thresholds).filter(([, v]) => v !== '' && v != null && Number.isFinite(Number(v)));
    const latest = latestMeasurements();
    const alerts = alertMessages();
    const openTasks = data.tasks.some(t => !t.done && t.dueDate && t.dueDate <= today());
    const dueChecks = data.treatments.some(t => t.nextCheck && t.nextCheck <= dayOffset(3));
    if (!latest.length && limits.length && !openTasks && !dueChecks) return `<div class="empty-state"><div><strong>Sem medições para avaliar</strong>Os limites estão definidos, mas ainda não chegaram leituras dos sensores.</div></div>`;
    if (!limits.length && !openTasks && !dueChecks) return `<div class="empty-state"><div><strong>Sem alertas configurados ou pendentes</strong>${latest.length ? 'As medições existem, mas ainda não há limites definidos para avaliar alertas.' : 'Define limites nas definições ou cria tarefas e datas de verificação para acompanhar alertas.'}</div></div>`;
    if (!alerts.length) return `<div class="notice"><span class="notice-icon">✓</span><div><strong>Sem alertas ativos</strong><p>Não há medições fora dos limites configurados nem tarefas vencidas.</p></div></div>`;
    return `<div class="grid">${alerts.slice(0, 10).map(a => `<div class="notice"><span class="notice-icon">!</span><div><strong>Alerta do apiário</strong><p>${esc(a)}</p></div></div>`).join('')}</div>`;
  }

  function dashboardPage() {
    const latest = latestMeasurements();
    const allVals = latest.map(sensorValues);
    const t = average(allVals.flatMap(v => v.tAll));
    const h = average(allVals.flatMap(v => v.hAll));
    const w = average(allVals.map(v => v.weight).filter(v => v != null));
    const apiaryStatus = !data.hives.length ? 'Sem colmeias registadas' : sensorState === 'connected' ? 'A receber medições' : sensorState === 'error' ? 'Sem resposta dos sensores' : 'À espera de ligação dos sensores';
    return `${pageHead('Painel principal', 'Resumo do apiário, das medições e da previsão local.', `<button class="button" data-action="sync">${icon('refresh')} Atualizar dados</button>`)}
      <div class="card status-summary"><span class="stat-icon">${icon('bee')}</span><div><strong>Estado geral do apiário</strong><small>${apiaryStatus} · o estado reflete apenas a ligação e os dados recebidos.</small></div><i class="dot ${sensorState === 'connected' ? 'ok' : sensorState === 'error' ? 'error' : ''}"></i></div>
      ${sensorState === 'connected' ? '' : `<div class="notice"><span class="notice-icon">i</span><div><strong>Ligação aos sensores ainda não configurada</strong><p>Os indicadores ficam vazios até receberem medições reais. Configura a API em Definições.</p></div><button class="button small" data-view="settings">Configurar</button></div>`}
      <div class="section-row dashboard-section-heading"><div><h2>Resumo do apiário</h2><p>Os detalhes e históricos estão organizados nas áreas do menu.</p></div></div>
      <div class="grid stats-grid dashboard-stats">${statCard('Colmeias', data.hives.length, 'Registadas no apiário', 'hive')}${statCard('Temperatura', t == null ? '<span class="data-empty">Sem dados</span>' : `${num(t)}<small> °C</small>`, 'Média das leituras recentes', 'temp', true)}${statCard('Humidade', h == null ? '<span class="data-empty">Sem dados</span>' : `${num(h)}<small> %</small>`, 'Média das leituras recentes', 'drop')}${statCard('Peso', w == null ? '<span class="data-empty">Sem dados</span>' : `${num(w)}<small> kg</small>`, 'Média das leituras com peso', 'weight', true)}</div>
      ${renderIpmaWidget()}
      <section class="dashboard-shortcuts"><div class="section-row"><div><h2>Acesso rápido</h2><p>Escolhe uma área para continuar.</p></div></div><div class="quick-link-grid">
        <button class="quick-link" data-view="apiaries"><span class="quick-link-icon">${icon('pin')}</span><span><strong>Apiários</strong><small>Localizações e organização</small></span>${icon('arrow')}</button>
        <button class="quick-link" data-view="hives"><span class="quick-link-icon">${icon('hive')}</span><span><strong>Colmeias</strong><small>Colónias e detalhes</small></span>${icon('arrow')}</button>
        <button class="quick-link" data-view="monitoring"><span class="quick-link-icon">${icon('sensor')}</span><span><strong>Monitorização</strong><small>Medições e histórico</small></span>${icon('arrow')}</button>
        <button class="quick-link" data-view="activities"><span class="quick-link-icon">${icon('visit')}</span><span><strong>Visitas e tarefas</strong><small>Planear e registar trabalho</small></span>${icon('arrow')}</button>
      </div></section>`;
  }

  function renderHives() {
    const action = `<button class="button primary" data-action="add-hive">${icon('plus')} Adicionar colmeia</button>`;
    const cards = data.hives.map(h => {
      const latest = latestMeasurements().find(m => m.hiveId === h.identifier);
      const v = sensorValues(latest);
      return `<article class="hive-card"><div><div class="hive-card-top"><span class="hive-avatar">${icon('hive')}</span><span class="status"><i class="dot ${latest ? 'ok' : ''}"></i>${latest ? 'Com medições' : 'Sem medições'}</span></div><h3>${esc(h.identifier)} · ${esc(h.name)}</h3><p>${icon('pin')} ${esc(h.location || 'Localização por indicar')}</p><p class="hive-apiary-label">Apiário: ${esc(apiaryLabel(h.apiaryId))}</p></div><div class="hive-card-foot"><span class="help-text">Instalada em ${fmtDate(h.installDate)}</span><button class="button small soft" data-action="hive-detail" data-id="${esc(h.identifier)}">Abrir ficha ${icon('arrow')}</button></div></article>`;
    }).join('');
    return `${pageHead('Colmeias', 'Identificação, localização e histórico individual.', action)}${data.hives.length ? `<div class="hive-grid">${cards}</div>` : `<div class="empty-state"><div><strong>Ainda não existem colmeias registadas</strong>Adiciona uma colmeia para começar a organizar o apiário.<div style="margin-top:13px"><button class="button primary" data-action="add-hive">${icon('plus')} Adicionar a primeira colmeia</button></div></div></div>`}`;
  }

  function renderHiveDetail() {
    const h = hiveFor(selectedHive);
    if (!h) { view = 'hives'; return renderHives(); }
    const records = sortedMeasurements(data.measurements.filter(m => m.hiveId === h.identifier));
    const vals = sensorValues(records.at(-1));
    const activity = activities().filter(a => a.hiveId === h.identifier);
    const health = [...data.healthRecords].filter(r => r.hiveId === h.identifier).sort((a,b) => new Date(b.date)-new Date(a.date));
    const treatments = [...data.treatments].filter(r => r.hiveId === h.identifier).sort((a,b) => new Date(b.startDate)-new Date(a.startDate));
    return `${pageHead(`${esc(h.identifier)} · ${esc(h.name)}`, `${esc(h.location || 'Localização por indicar')} · ${esc(apiaryLabel(h.apiaryId))} · Instalada em ${fmtDate(h.installDate)}`, `<button class="button" data-action="edit-hive" data-id="${esc(h.identifier)}">${icon('edit')} Editar colmeia</button>`)}
      <div class="section-row"><h2>Última medição</h2><button class="section-action" data-view="monitoring">Abrir monitorização →</button></div>
      <div class="grid stats-grid">${statCard('Temperatura média', average(vals.tAll) == null ? '<span class="data-empty">Sem dados</span>' : `${num(average(vals.tAll))}<small> °C</small>`, 'Leituras DHT disponíveis', 'temp', true)}${statCard('Humidade média', average(vals.hAll) == null ? '<span class="data-empty">Sem dados</span>' : `${num(average(vals.hAll))}<small> %</small>`, 'Leituras DHT disponíveis', 'drop')}${statCard('Peso atual', vals.weight == null ? '<span class="data-empty">Sem dados</span>' : `${num(vals.weight)}<small> kg</small>`, 'Célula de carga + HX711', 'weight', true)}${statCard('Medições guardadas', records.length, 'Recebidas da fonte configurada', 'sensor')}</div>
      <div class="section-row"><h2>Histórico desta colmeia</h2></div><div class="grid chart-grid">${chartCard('Temperatura', 'Média dos sensores disponíveis · °C', records, 'temperature')}${chartCard('Humidade', 'Média dos sensores disponíveis · %', records, 'humidity')}${chartCard('Peso', 'Célula de carga · kg', records, 'weight')}</div>
      <div class="two-col"><section><div class="section-row"><h2>Medições</h2></div>${latestReadingRows(records, 20)}</section><section><div class="section-row"><h2>Visitas e tarefas</h2></div>${activity.length ? `<div class="table-wrap"><table><thead><tr><th>Data</th><th>Tipo</th><th>Descrição</th></tr></thead><tbody>${activity.map(a => `<tr><td>${fmtDate(a.date)}</td><td>${esc(a.type)}</td><td>${esc(a.title)} · ${esc(a.text || '')}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem histórico de atividades</strong>Os registos desta colmeia aparecerão aqui.</div></div>`}</section></div>
      <div class="two-col"><section><div class="section-row"><div><h2>Saúde da colónia</h2><p>${health.length} registo${health.length === 1 ? '' : 's'}</p></div><button class="button small primary" data-action="add-health" data-id="${esc(h.identifier)}">Registar observação</button></div>${health.length ? `<div class="table-wrap"><table><thead><tr><th>Data</th><th>Rainha</th><th>Criação</th><th>Força</th><th>Reservas</th><th>Observações</th></tr></thead><tbody>${health.slice(0,8).map(r => `<tr><td>${fmtDate(r.date)}</td><td>${esc(r.queen || '—')}</td><td>${esc(r.brood || '—')}</td><td>${esc(r.strength || '—')}</td><td>${esc(r.reserves || '—')}</td><td>${esc(r.notes || '—')}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem observações de saúde</strong>Regista o que observaste durante uma inspeção.</div></div>`}</section>
      <section><div class="section-row"><div><h2>Tratamentos e controlo</h2><p>Registos e datas de acompanhamento.</p></div><button class="button small primary" data-action="add-treatment" data-id="${esc(h.identifier)}">Registar intervenção</button></div>${treatments.length ? `<div class="table-wrap"><table><thead><tr><th>Início</th><th>Tipo</th><th>Produto</th><th>Verificação</th><th>Notas</th></tr></thead><tbody>${treatments.slice(0,8).map(r => `<tr><td>${fmtDate(r.startDate)}</td><td>${esc(r.type)}</td><td>${esc(r.product || '—')}</td><td>${fmtDate(r.nextCheck)}</td><td>${esc(r.notes || '—')}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem tratamentos registados</strong>Guarda o nome e as datas indicadas pelo rótulo ou técnico.</div></div>`}</section></div>
      <div class="section-row"><button class="button" data-view="hives">← Voltar às colmeias</button><button class="button danger" data-action="delete-hive" data-id="${esc(h.identifier)}">${icon('trash')} Eliminar colmeia</button></div>`;
  }

  function latestForHive(id) { return [...data.measurements].filter(m => m.hiveId === id).sort((a,b) => new Date(b.measuredAt)-new Date(a.measuredAt))[0] || null; }
  function readingCard(title, sub, temperature, humidity) {
    return `<article class="sensor-card"><h3>${title}</h3><p class="muted">${sub}</p><div class="sensor-values"><div class="sensor-value-box"><span>Temperatura</span><strong>${temperature == null ? '—' : `${num(temperature)} °C`}</strong></div><div class="sensor-value-box"><span>Humidade</span><strong>${humidity == null ? '—' : `${num(humidity)} %`}</strong></div></div></article>`;
  }
  function renderMonitoring() {
    const selected = selectedHive || '';
    const records = sortedMeasurements(data.measurements.filter(m => !selected || m.hiveId === selected));
    const latest = selected ? latestForHive(selected) : null;
    const latestValues = sensorValues(latest);
    const allLatest = selected ? [latest].filter(Boolean) : latestMeasurements();
    const stats = allLatest.map(sensorValues);
    const avg11T = average(stats.flatMap(v => v.t11)), avg11H = average(stats.flatMap(v => v.h11));
    const hiveOptions = data.hives.map(h => `<option value="${esc(h.identifier)}" ${selected === h.identifier ? 'selected' : ''}>${esc(h.identifier)} · ${esc(h.name)}</option>`).join('');
    return `${pageHead('Monitorização', 'Leituras dos DHT11, DHT22 e célula de carga HX711.', `<button class="button" data-action="sync">${icon('refresh')} Sincronizar</button>`)}
      <div class="filter-row"><label for="monitor-hive" class="help-text">Colmeia</label><select id="monitor-hive"><option value="">Todas as colmeias</option>${hiveOptions}</select><span class="status"><i class="dot ${sensorState === 'connected' ? 'ok' : ''}"></i>${sensorState === 'connected' ? 'Fonte ligada' : 'Fonte sem ligação'}</span><button class="button small" data-view="settings">Configurar fonte</button></div>
      ${!records.length ? `<div class="notice"><span class="notice-icon">i</span><div><strong>Sem medições reais disponíveis</strong><p>Quando a API configurada enviar dados, os valores individuais, médias e gráficos serão apresentados nesta página.</p></div></div>` : ''}
      <div class="section-row"><div><h2>Leituras atuais</h2><p>${latest ? `Última medição: ${fmtDateTime(latest.measuredAt)}` : 'Valores da medição mais recente.'}</p></div></div>
      <div class="sensor-cards">${readingCard('DHT11 · Sensor 1', 'Medição individual', average(latestValues.t11?.slice(0,1)) ?? latest?.dht11_1?.temperature ?? null, latest?.dht11_1?.humidity ?? null)}${readingCard('DHT11 · Sensor 2', 'Medição individual', latest?.dht11_2?.temperature ?? null, latest?.dht11_2?.humidity ?? null)}${readingCard('Média dos DHT11', 'Média dos dois sensores disponíveis', avg11T, avg11H)}${readingCard('DHT22', 'Medição individual', latest?.dht22?.temperature ?? null, latest?.dht22?.humidity ?? null)}<article class="sensor-card"><h3>Peso</h3><p class="muted">Célula de carga + HX711</p><div class="sensor-value-box"><span>Leitura atual</span><strong>${latestValues.weight == null ? '—' : `${num(latestValues.weight)} kg`}</strong></div></article><article class="sensor-card"><h3>Médias gerais</h3><p class="muted">DHT11 e DHT22 disponíveis</p><div class="sensor-values"><div class="sensor-value-box"><span>Temperatura</span><strong>${average(latestValues.tAll) == null ? '—' : `${num(average(latestValues.tAll))} °C`}</strong></div><div class="sensor-value-box"><span>Humidade</span><strong>${average(latestValues.hAll) == null ? '—' : `${num(average(latestValues.hAll))} %`}</strong></div></div></article></div>
      <div class="section-row"><div><h2>Histórico</h2><p>Os gráficos usam as medições guardadas neste navegador.</p></div></div><div class="grid chart-grid">${chartCard('Temperatura', 'Média dos sensores · °C', records, 'temperature')}${chartCard('Humidade', 'Média dos sensores · %', records, 'humidity')}${chartCard('Peso', 'HX711 · kg', records, 'weight')}</div>
      <div class="section-row"><h2>Registos recebidos</h2></div>${latestReadingRows(records, 50)}`;
  }

  function renderActivities() {
    const options = data.hives.map(h => `<option value="${esc(h.identifier)}">${esc(h.identifier)} · ${esc(h.name)}</option>`).join('');
    const visits = [...data.visits].sort((a,b) => new Date(b.date)-new Date(a.date));
    const tasks = [...data.tasks].sort((a,b) => (a.done - b.done) || new Date(a.dueDate)-new Date(b.dueDate));
    return `${pageHead('Visitas e tarefas', 'Regista observações, intervenções e próximos trabalhos.')}
      ${!data.hives.length ? `<div class="notice" style="margin-bottom:15px"><span class="notice-icon">i</span><div><strong>Sem colmeias registadas</strong><p>Podes criar registos sem associação ou adicionar uma colmeia primeiro.</p></div><button class="button small" data-view="hives">Colmeias</button></div>` : ''}
      <div class="two-col"><section class="card"><h2 style="margin:0 0 15px;font-size:.98rem">Registar visita</h2><form id="visit-form" class="form-grid"><div class="field"><label for="visit-hive">Colmeia</label><select id="visit-hive"><option value="">Sem associação</option>${options}</select></div><div class="field"><label for="visit-date">Data</label><input id="visit-date" type="date" value="${today()}" required></div><div class="field"><label for="visit-type">Tipo de visita</label><select id="visit-type"><option>Inspeção</option><option>Manutenção</option><option>Alimentação</option><option>Tratamento</option><option>Colheita</option><option>Outro</option></select></div><div class="field full"><label for="visit-notes">Observações e intervenções</label><textarea id="visit-notes" placeholder="O que observaste ou fizeste?" required></textarea></div><div class="field full form-actions"><button class="button primary" type="submit">Guardar visita</button></div></form></section>
      <section class="card"><h2 style="margin:0 0 15px;font-size:.98rem">Criar tarefa</h2><form id="task-form" class="form-grid"><div class="field full"><label for="task-title">Tarefa</label><input id="task-title" type="text" maxlength="120" placeholder="Ex.: verificar reservas" required></div><div class="field"><label for="task-hive">Colmeia</label><select id="task-hive"><option value="">Apiário / sem associação</option>${options}</select></div><div class="field"><label for="task-date">Data prevista</label><input id="task-date" type="date" value="${today()}" required></div><div class="field full"><label for="task-notes">Notas (opcional)</label><textarea id="task-notes" placeholder="Detalhes adicionais"></textarea></div><div class="field full form-actions"><button class="button primary" type="submit">Adicionar tarefa</button></div></form></section></div>
      <div class="two-col"><section><div class="section-row"><h2>Tarefas</h2><span class="help-text">${tasks.filter(t=>!t.done).length} por concluir</span></div>${tasks.length ? `<div class="table-wrap"><table><thead><tr><th>Estado</th><th>Data</th><th>Tarefa</th><th>Colmeia</th><th></th></tr></thead><tbody>${tasks.map(t => `<tr><td><button class="button small ${t.done ? 'soft' : ''}" data-action="toggle-task" data-id="${esc(t.id)}">${t.done ? 'Concluída' : 'Por concluir'}</button></td><td>${fmtDate(t.dueDate)}</td><td><strong>${esc(t.title)}</strong>${t.notes ? `<br><span class="help-text">${esc(t.notes)}</span>` : ''}</td><td>${esc(hiveLabel(t.hiveId))}</td><td><button class="icon-button" data-action="delete-task" data-id="${esc(t.id)}" aria-label="Eliminar tarefa">${icon('trash')}</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem tarefas</strong>Cria uma tarefa para organizar o trabalho no apiário.</div></div>`}</section>
      <section><div class="section-row"><h2>Histórico de visitas</h2><span class="help-text">${visits.length} registos</span></div>${visits.length ? `<div class="table-wrap"><table><thead><tr><th>Data</th><th>Tipo</th><th>Colmeia</th><th>Observações</th><th></th></tr></thead><tbody>${visits.map(v => `<tr><td>${fmtDate(v.date)}</td><td>${esc(v.type)}</td><td>${esc(hiveLabel(v.hiveId))}</td><td>${esc(v.notes)}</td><td><button class="icon-button" data-action="delete-visit" data-id="${esc(v.id)}" aria-label="Eliminar visita">${icon('trash')}</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem visitas registadas</strong>Os registos aparecerão aqui depois de guardados.</div></div>`}</section></div>`;
  }

  function renderCamera() {
    const stream = data.settings.cameraUrl || '';
    const photos = [...data.photos].sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt));
    const options = data.hives.map(h => `<option value="${esc(h.identifier)}">${esc(h.identifier)} · ${esc(h.name)}</option>`).join('');
    return `${pageHead('Câmara e imagens', 'Consulta o stream da ESP32-CAM e guarda fotografias associadas às colmeias.')}
      <div class="two-col"><section class="card"><div class="section-row" style="margin-top:0"><div><h2>Imagem da câmara</h2><p>O stream aparece quando um endereço real estiver configurado.</p></div><button class="button small" data-view="settings">Configurar URL</button></div><div class="camera-frame"><img id="camera-stream" src="${stream ? esc(stream) : ''}" alt="Stream da ESP32-CAM" ${stream ? '' : 'hidden'}><div id="camera-empty" class="camera-placeholder" ${stream ? 'hidden' : ''}><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="12" width="38" height="29" rx="4"/><path d="m15 12 3-5h12l3 5"/><circle cx="24" cy="27" r="8"/></svg><strong>Stream ainda não configurado</strong><p>Adiciona o endereço MJPEG da ESP32-CAM nas definições. Não existe ligação ativa neste momento.</p></div></div><p class="help-text" id="camera-status-text" style="margin:10px 0 0">${stream ? 'A tentar abrir o endereço configurado…' : 'Sem ligação à câmara.'}</p></section>
      <section class="card"><h2 style="margin:0 0 5px;font-size:.98rem">Guardar fotografia</h2><p class="help-text" style="margin:0 0 15px">Adiciona uma imagem e associa-a a uma colmeia. O ficheiro fica guardado neste navegador.</p><form id="photo-form" class="form-grid"><div class="field full"><label for="photo-file">Imagem</label><input id="photo-file" type="file" accept="image/*" required><small>As imagens são reduzidas para poupar espaço.</small></div><div class="field"><label for="photo-hive">Colmeia</label><select id="photo-hive"><option value="">Sem associação</option>${options}</select></div><div class="field"><label for="photo-date">Data</label><input id="photo-date" type="date" value="${today()}" required></div><div class="field full"><label for="photo-note">Observação (opcional)</label><input id="photo-note" type="text" maxlength="140" placeholder="Ex.: entrada da colmeia"></div><div class="field full form-actions"><button class="button primary" type="submit">Guardar fotografia</button></div></form><div class="notice" style="margin-top:17px"><span class="notice-icon">i</span><div><strong>Deteção de pragas em preparação</strong><p>A deteção de vespas e traças não está implementada nesta versão.</p></div></div></section></div>
      <div class="section-row"><div><h2>Histórico de fotografias</h2><p>${photos.length} imagem${photos.length === 1 ? '' : 'ns'} guardada${photos.length === 1 ? '' : 's'} neste navegador.</p></div></div>${photos.length ? `<div class="gallery-grid">${photos.map(p => `<article class="photo-card"><img src="${esc(p.dataUrl)}" alt="${esc(p.note || 'Fotografia do apiário')}" loading="lazy"><div class="photo-info"><strong>${esc(hiveLabel(p.hiveId))}</strong><span>${fmtDate(p.createdAt)}${p.note ? ` · ${esc(p.note)}` : ''}</span></div><div class="photo-actions"><button class="button small danger" data-action="delete-photo" data-id="${esc(p.id)}">Eliminar</button></div></article>`).join('')}</div>` : `<div class="empty-state"><div><strong>Ainda não há fotografias</strong>As imagens guardadas ficarão disponíveis nesta galeria.</div></div>`}`;
  }

  function renderSettings() {
    const s = data.settings, t = s.thresholds || {};
    const user = window.MAIAFirebase?.getCurrentUser?.();
    const profile = beekeeperProfile || {};
    return `${pageHead('Definições', 'Preferências, ligações e estado do sistema.')}
      <div class="settings-grid"><section class="card settings-card"><h2>Perfil do apicultor</h2><p>Informações pessoais e do apiário guardadas na tua conta MAIA.</p><div class="system-list"><div class="system-item"><span>Nome completo</span><strong>${esc(profile.fullName || user?.displayName || 'Não indicado')}</strong></div><div class="system-item"><span>Email</span><strong>${esc(user?.email || '—')}</strong></div><div class="system-item"><span>Telefone</span><strong>${esc(profile.phone || 'Não indicado')}</strong></div><div class="system-item"><span>Apiário</span><strong>${esc(profile.apiaryName || 'Não indicado')}</strong></div><div class="system-item"><span>Localização</span><strong>${esc(profile.apiaryLocation || 'Não indicada')}</strong></div></div><p class="help-text" style="margin-top:10px">Os dados opcionais aparecem como “Não indicado” se não foram preenchidos no registo.</p><div class="form-actions" style="margin-top:14px"><button class="button primary" data-action="edit-profile">Editar informações</button></div></section>
      <section class="card settings-card"><h2>Conta e Firebase</h2><p>A conta é gerida pelo Firebase Authentication. As medições recebidas são guardadas no Cloud Firestore e associadas a esta conta.</p><div class="system-list"><div class="system-item"><span>Conta ativa</span><strong>${esc(user?.email || '—')}</strong></div><div class="system-item"><span>Cloud Firestore</span><strong>${esc(window.MAIAFirebase?.getDbStateLabel?.() || 'A verificar')}</strong></div></div><div class="form-actions" style="margin-top:14px"><button class="button" data-action="test-firebase">Testar ligação</button><button class="button danger" data-action="logout">Terminar sessão</button></div><p class="help-text" style="margin-top:10px">Apiários, colmeias, visitas, tarefas, saúde, tratamentos, colheitas, fotografias e preferências ficam guardados neste navegador. Exporta cópias regularmente.</p></section>
      <section class="card settings-card"><h2>Aparência</h2><p>Escolhe um dos dois estilos. A preferência fica guardada neste navegador.</p><div class="theme-choices"><label class="theme-choice"><input type="radio" name="theme" value="light" ${s.theme === 'light' ? 'checked' : ''}><span class="theme-swatch"></span><span><strong>Claro</strong><small>Fundo claro e tons verdes</small></span></label><label class="theme-choice"><input type="radio" name="theme" value="dark" ${s.theme === 'dark' ? 'checked' : ''}><span class="theme-swatch dark"></span><span><strong>Escuro</strong><small>Fundo escuro e tons verdes</small></span></label></div></section>
      <section class="card settings-card"><h2>Assistente de apicultura</h2><p>Para responder a perguntas fora dos guias locais, liga um serviço de IA através de um servidor seguro.</p><form id="assistant-settings-form" class="form-grid"><div class="field full"><label for="assistant-url">Endereço do serviço</label><input id="assistant-url" type="url" value="${esc(s.assistantUrl || '')}" placeholder="https://o-teu-servidor.pt/api/chat"><small>O servidor deve aceitar pedidos JSON com o histórico da conversa e devolver uma resposta. Tem de permitir CORS para o site.</small></div><div class="field full"><div class="notice"><span class="notice-icon">i</span><div><strong>Privacidade e segurança</strong><p>Ao ligar o serviço, a pergunta e as últimas mensagens do chat são enviadas para esse endereço. Usa apenas um servidor de confiança. A chave da IA deve ficar no servidor; nunca a coloques aqui nem no código do site. Podes apagar o endereço para desligar.</p></div></div></div><div class="field full form-actions"><button class="button primary" type="submit">Guardar ligação</button></div></form><details><summary>Formato esperado do serviço</summary><p class="help-text">A MAIA envia um pedido POST com <code>messages</code> e <code>question</code>. A resposta deve ser JSON com uma propriedade <code>answer</code> em texto. O serviço deve responder em HTTPS e guardar qualquer chave de IA apenas no servidor.</p></details></section>
      <section class="card settings-card"><h2>Fonte de medições</h2><p>URL de uma API que publique JSON com as leituras reais do Arduino/ESP32.</p><form id="sensor-settings-form" class="form-grid"><div class="field full"><label for="sensor-url">URL da API</label><input id="sensor-url" type="url" value="${esc(s.sensorUrl || '')}" placeholder="http://192.168.1.50/api/measurements"><small>A origem tem de permitir pedidos do site (CORS) e devolver os dados no formato indicado abaixo.</small></div><div class="field"><label for="poll-seconds">Intervalo de atualização (segundos)</label><input id="poll-seconds" type="number" min="10" max="3600" step="5" value="${Number(s.pollSeconds) || 30}"></div><div class="field form-actions" style="align-self:end"><button class="button primary" type="submit">Guardar ligação</button></div></form><details><summary>Formato esperado da API</summary><p class="help-text">Cada medição identifica a colmeia pelo identificador criado em Gestão de colmeias. Troca os valores null por leituras recolhidas pelos sensores.</p><pre class="code-block">{
  "measurements": [{
    "hiveId": "COL-01",
    "measuredAt": "2026-11-05T12:30:00Z",
    "dht11": [
      { "temperature": null, "humidity": null },
      { "temperature": null, "humidity": null }
    ],
    "dht22": { "temperature": null, "humidity": null },
    "weightKg": null
  }]
}</pre></details></section>
      <section class="card settings-card"><h2>Câmara ESP32-CAM</h2><p>Indica o endereço de imagem MJPEG disponibilizado pelo firmware da câmara.</p><form id="camera-settings-form" class="form-grid"><div class="field full"><label for="camera-url">URL do stream</label><input id="camera-url" type="url" value="${esc(s.cameraUrl || '')}" placeholder="http://192.168.1.51:81/stream"><small>O caminho depende do modelo e do firmware. O endereço não é presumido.</small></div><div class="field full form-actions"><button class="button primary" type="submit">Guardar câmara</button></div></form></section>
      <section class="card settings-card"><h2>Limites de alerta</h2><p>Os limites ficam desativados até serem definidos pelo apicultor. Não são aplicados valores padrão.</p><form id="threshold-form" class="form-grid"><div class="field"><label for="temp-min">Temperatura mínima (°C)</label><input id="temp-min" type="number" step="0.1" value="${esc(t.tempMin ?? '')}" placeholder="Desativado"></div><div class="field"><label for="temp-max">Temperatura máxima (°C)</label><input id="temp-max" type="number" step="0.1" value="${esc(t.tempMax ?? '')}" placeholder="Desativado"></div><div class="field"><label for="hum-min">Humidade mínima (%)</label><input id="hum-min" type="number" step="0.1" value="${esc(t.humidityMin ?? '')}" placeholder="Desativado"></div><div class="field"><label for="hum-max">Humidade máxima (%)</label><input id="hum-max" type="number" step="0.1" value="${esc(t.humidityMax ?? '')}" placeholder="Desativado"></div><div class="field"><label for="weight-min">Peso mínimo (kg)</label><input id="weight-min" type="number" step="0.1" value="${esc(t.weightMin ?? '')}" placeholder="Desativado"></div><div class="field form-actions" style="align-self:end"><button class="button primary" type="submit">Guardar limites</button></div></form></section>
      <section class="card settings-card"><h2>Estado do sistema</h2><p>Estado observado por esta aplicação.</p><div class="system-list"><div class="system-item"><span>Sensores</span><strong>${sensorState === 'connected' ? 'A receber dados' : sensorState === 'error' ? 'Sem resposta' : 'Não ligados'}</strong></div><div class="system-item"><span>ESP32-CAM</span><strong>${cameraState === 'connected' ? 'Stream disponível' : s.cameraUrl ? 'URL configurado; ligação pendente' : 'Não configurada'}</strong></div><div class="system-item"><span>Assistente de IA</span><strong>${s.assistantUrl ? 'URL guardado; ligação por confirmar' : 'Não ligado · base local ativa'}</strong></div><div class="system-item"><span>Base de dados online</span><strong>${esc(window.MAIAFirebase?.getDbStateLabel?.() || 'Não configurada')}</strong></div><div class="system-item"><span>Biblioteca apícola</span><strong>${knowledgeEntries().length} guias locais</strong></div><div class="system-item"><span>Armazenamento atual</span><strong>Firebase (medições) · navegador (restantes dados)</strong></div><div class="system-item"><span>Compatibilidade</span><strong>HTML · CSS · JavaScript · GitHub Pages</strong></div></div><p class="help-text" style="margin-top:12px">O GitHub Pages publica ficheiros estáticos. A ligação ao Firebase usa os SDKs web e as regras de segurança do Firestore.</p></section>
      <section class="card settings-card"><h2>Dados e cópias de segurança</h2><p>Exporta ou importa os registos guardados neste navegador.</p><div style="display:flex;flex-wrap:wrap;gap:9px"><button class="button" data-action="export">${icon('export')} Exportar dados</button><label class="button" for="import-file">Importar cópia<input id="import-file" type="file" accept="application/json" hidden></label><button class="button danger" data-action="clear-local">Apagar dados locais</button></div></section>
      <section class="card settings-card"><h2>Instalar e usar no Android</h2><p>Descarrega o instalador APK da MAIA ou instala a versão web neste dispositivo. A aplicação Android precisa de ligação à Internet para carregar o site e sincronizar dados.</p><div class="form-actions" style="justify-content:flex-start"><a class="button primary" href="${APK_DOWNLOAD_URL}">${icon('download')} Descarregar APK</a><button class="button outline" data-action="install-app">Instalar versão web</button></div><p class="help-text" id="pwa-status">A instalação da versão web depende do navegador. O APK é descarregado como ficheiro para Android.</p></section>
      <section class="card settings-card"><h2>Sobre a MAIA</h2><p>Plataforma Inteligente de Gestão e Monitorização de Apiários.</p><div class="system-list"><div class="system-item"><span>Projeto</span><strong>Apicultura e tecnologia</strong></div><div class="system-item"><span>Versão</span><strong>Protótipo funcional · 1.2</strong></div><div class="system-item"><span>PWA</span><strong>Instalação e cache offline ativadas</strong></div><div class="system-item"><span>Autenticação</span><strong>Firebase Authentication</strong></div></div></section></div>`;
  }

  function renderProfile() {
    const user = window.MAIAFirebase?.getCurrentUser?.();
    const profile = beekeeperProfile || {};
    const name = profile.fullName || user?.displayName || 'Apicultor MAIA';
    const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part.charAt(0)).join('').toUpperCase() || 'A';
    return `${pageHead('Perfil do apicultor', 'Os teus dados pessoais e as informações do teu apiário.', '<button class="button primary" data-action="edit-profile">Editar informações</button>')}
      <section class="card profile-hero"><div class="profile-avatar" aria-hidden="true">${esc(initials)}</div><div class="profile-hero-info"><p class="eyebrow">Conta MAIA</p><h2>${esc(name)}</h2><p>${esc(user?.email || 'Email não disponível')}</p></div><button class="button danger" data-action="logout">Terminar sessão</button></section>
      <div class="profile-details-grid"><section class="card profile-details"><span class="profile-section-icon">${icon('profile')}</span><h2>Dados pessoais</h2><div class="system-list"><div class="system-item"><span>Nome completo</span><strong>${esc(profile.fullName || user?.displayName || 'Não indicado')}</strong></div><div class="system-item"><span>Email da conta</span><strong>${esc(user?.email || 'Não disponível')}</strong></div><div class="system-item"><span>Telefone</span><strong>${esc(profile.phone || 'Não indicado')}</strong></div></div></section>
      <section class="card profile-details"><span class="profile-section-icon">${icon('pin')}</span><h2>O meu apiário</h2><div class="system-list"><div class="system-item"><span>Nome</span><strong>${esc(profile.apiaryName || 'Não indicado')}</strong></div><div class="system-item"><span>Localização</span><strong>${esc(profile.apiaryLocation || 'Não indicada')}</strong></div></div><p class="help-text" style="margin-top:12px">Os campos opcionais aparecem como “Não indicado” se não foram preenchidos no registo.</p></section></div>
      <div class="notice profile-notice"><span class="notice-icon">i</span><div><strong>Perfil da tua conta</strong><p>Estas informações são guardadas na tua conta MAIA e associadas aos dados do teu apiário.</p></div></div>`;
  }

  function editProfileForm() {
    const user = window.MAIAFirebase?.getCurrentUser?.();
    if (!user) { notify('Inicia sessão para editar o teu perfil.'); return; }
    const profile = beekeeperProfile || {};
    openModal('Editar perfil', 'Altera os teus dados pessoais e as informações do apiário.', `<form id="profile-form" class="form-grid">
      <div class="field full"><label for="profile-name">Nome completo *</label><input id="profile-name" type="text" autocomplete="name" maxlength="100" required value="${esc(profile.fullName || user.displayName || '')}" placeholder="O teu nome"></div>
      <div class="field full"><label for="profile-email">Email da conta</label><input id="profile-email" type="email" value="${esc(user.email || '')}" readonly><small>O email é gerido pelo Firebase Authentication.</small></div>
      <div class="field"><label for="profile-phone">Telefone</label><input id="profile-phone" type="tel" autocomplete="tel" maxlength="30" value="${esc(profile.phone || '')}" placeholder="Opcional"></div>
      <div class="field"><label for="profile-apiary-name">Nome do apiário</label><input id="profile-apiary-name" type="text" maxlength="100" value="${esc(profile.apiaryName || '')}" placeholder="Opcional"></div>
      <div class="field full"><label for="profile-apiary-location">Localização do apiário</label><input id="profile-apiary-location" type="text" autocomplete="address-level2" maxlength="120" value="${esc(profile.apiaryLocation || '')}" placeholder="Localidade ou concelho"></div>
      <div class="field full form-actions"><button class="button" type="button" data-action="close-modal">Cancelar</button><button class="button primary" type="submit">Guardar alterações</button></div>
    </form>`);
    const form = document.querySelector('#profile-form');
    form?.addEventListener('submit', async event => {
      event.preventDefault();
      const saveButton = form.querySelector('button[type="submit"]');
      if (saveButton.disabled) return;
      saveButton.disabled = true;
      const updatedProfile = {
        fullName: document.querySelector('#profile-name').value.trim(),
        phone: document.querySelector('#profile-phone').value.trim(),
        apiaryName: document.querySelector('#profile-apiary-name').value.trim(),
        apiaryLocation: document.querySelector('#profile-apiary-location').value.trim()
      };
      try {
        const savedProfile = await window.MAIAFirebase?.saveUserProfile?.(updatedProfile);
        if (!savedProfile) throw new Error('A ligação à conta Firebase não está disponível.');
        beekeeperProfile = savedProfile;
        closeModal();
        render();
        notify('Perfil atualizado e guardado na tua conta.');
      } catch (error) {
        notify(`Não foi possível guardar o perfil: ${error.message}`);
        saveButton.disabled = false;
      }
    });
  }

  function knowledgeEntries() { return Array.isArray(window.MAIA_KNOWLEDGE) ? window.MAIA_KNOWLEDGE : []; }
  function knowledgeFor(id) { return knowledgeEntries().find(article => article.id === id); }
  function knowledgeQuestionsFor(article) { return window.MAIA_KNOWLEDGE_QUESTIONS?.[article.id] || article.questions || []; }
  const KNOWLEDGE_GROUPS = [
    { name: 'Abelhas e comportamento', ids: ['colonia', 'ciclo', 'enxameacao', 'rainha', 'operarias', 'zangoes', 'comunicacao'] },
    { name: 'Doenças das abelhas', ids: ['varroose', 'saude', 'higiene', 'loques', 'colonia-sem-rainha', 'padrao-criacao', 'nosemose', 'cria-giz'] },
    { name: 'Pragas e ameaças', ids: ['pragas', 'velutina', 'aethina', 'traca', 'pesticidas'] },
    { name: 'Maneio e apiário', ids: ['inspecao', 'estacoes', 'reservas', 'apiario', 'inverno', 'forca-colonia', 'agua-abelhas', 'fluxo-nectar', 'nucleo', 'quadros-favos', 'alimentacao-suplem', 'divisao-colonia', 'uniao-colonias'] },
    { name: 'Colmeias e equipamento', ids: ['equipamento', 'componentes', 'modelos-colmeia'] },
    { name: 'Ambiente e polinização', ids: ['polinizacao', 'abelhas-nativas', 'flora'] },
    { name: 'Produtos apícolas', ids: ['mel', 'produtos', 'mel-higiene', 'colheita-mel', 'recolha-polen', 'cera-apicola', 'propolis'] },
    { name: 'Sensores e tecnologia', ids: ['sensores'] },
    { name: 'Gestão e legislação', ids: ['registo', 'transumancia', 'registos'] },
    { name: 'Segurança no apiário', ids: ['picadas', 'fumigador'] },
    { name: 'Primeiros passos', ids: ['introducao'] }
  ];
  function knowledgeGroupFor(article) {
    return KNOWLEDGE_GROUPS.find(group => group.ids.includes(article.id))?.name || 'Outros temas';
  }
  function knowledgeGroupCounts(articles = knowledgeEntries()) {
    return KNOWLEDGE_GROUPS.map(group => ({ name: group.name, count: articles.filter(article => group.ids.includes(article.id)).length })).filter(group => group.count);
  }
  function renderTopicVideoLink(topic) {
    const query = encodeURIComponent(`${topic} apicultura português`);
    const url = `https://www.youtube.com/results?search_query=${query}`;
    return `<a class="topic-video-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span class="topic-video-play" aria-hidden="true">▶</span><span><strong>Pesquisar vídeos sobre ${esc(topic)}</strong><small>Os resultados abrem no YouTube</small></span>${icon('arrow')}</a>`;
  }
  function renderKnowledgeQuiz() {
    if (!knowledgeQuizStarted) {
      return `<section class="card knowledge-quiz-card"><div class="quiz-card-heading"><div><span class="knowledge-category">Questionário facultativo</span><h2>Avalia os teus conhecimentos de apicultura</h2><p>10 perguntas de escolha múltipla · 2 pontos por resposta certa · resultado de 0 a 20.</p></div><span class="quiz-badge">${knowledgeQuizResult ? `${Number(knowledgeQuizResult.score) || 0}/20` : 'Opcional'}</span></div>${knowledgeQuizResult ? `<p class="quiz-last-result">Último resultado: <strong>${Number(knowledgeQuizResult.score) || 0}/20</strong> · ${fmtDateTime(knowledgeQuizResult.completedAt)}</p>` : ''}<div class="quiz-card-actions"><button class="button primary" data-action="start-knowledge-quiz">${knowledgeQuizResult ? 'Refazer questionário' : 'Começar questionário'}</button></div><p class="help-text quiz-disclaimer">É uma autoavaliação formativa; não substitui formação, aconselhamento técnico nem certificação.</p></section>`;
    }
    if (knowledgeQuizSubmitted && knowledgeQuizResult) {
      const score = Math.max(0, Math.min(20, Number(knowledgeQuizResult.score) || 0));
      const feedback = score >= 18 ? 'Excelente resultado. Continua a acompanhar fontes técnicas atualizadas.' : score >= 14 ? 'Mostras uma base sólida de conhecimentos de apicultura.' : score >= 8 ? 'Tens uma boa base e podes aprofundar alguns temas na biblioteca.' : 'A biblioteca apícola pode ajudar-te a rever estes temas ao teu ritmo.';
      const review = KNOWLEDGE_QUIZ.map((question, index) => {
        const answer = Number(knowledgeQuizResult.answers?.[index]);
        const correct = answer === question.correct;
        return `<article class="quiz-review-item ${correct ? 'is-correct' : 'is-incorrect'}"><strong>${index + 1}. ${esc(question.prompt)} <span>${correct ? '+2 pontos' : '0 pontos'}</span></strong><p>A tua resposta: ${esc(question.options[answer] ?? 'Sem resposta')}</p>${correct ? '' : `<p>Resposta certa: ${esc(question.options[question.correct])}</p>`}<small>${esc(question.explanation)}</small></article>`;
      }).join('');
      return `<section class="card knowledge-quiz-card quiz-completed"><div class="quiz-card-heading"><div><span class="knowledge-category">Resultado do questionário</span><h2>Concluído</h2><p>${esc(feedback)}</p></div><div class="quiz-score-circle"><strong>${score}</strong><span>/20</span></div></div><p class="quiz-last-result">Realizado em ${fmtDateTime(knowledgeQuizResult.completedAt)}. O resultado fica guardado nesta conta.</p><div class="quiz-review-list">${review}</div><div class="quiz-card-actions"><button class="button primary" data-action="start-knowledge-quiz">Refazer questionário</button><button class="button" data-action="close-knowledge-quiz">Voltar à biblioteca</button></div></section>`;
    }
    const questions = KNOWLEDGE_QUIZ.map((question, index) => `<fieldset class="quiz-question"><legend>${index + 1}. ${esc(question.prompt)}</legend><div class="quiz-options">${question.options.map((option, optionIndex) => `<label class="quiz-option"><input type="radio" name="${esc(question.id)}" value="${optionIndex}" required><span>${esc(option)}</span></label>`).join('')}</div></fieldset>`).join('');
    return `<section class="card knowledge-quiz-card"><div class="quiz-card-heading"><div><span class="knowledge-category">Questionário facultativo</span><h2>Conhecimentos de apicultura</h2><p>Escolhe uma resposta em cada pergunta. Cada resposta certa vale 2 pontos.</p></div><span class="quiz-badge">0–20 pontos</span></div><form id="knowledge-quiz-form" class="knowledge-quiz-form">${questions}<div class="quiz-card-actions"><button class="button primary" type="submit">Ver a minha nota</button><button class="button" type="button" data-action="close-knowledge-quiz">Cancelar</button></div></form><p class="help-text quiz-disclaimer">É uma autoavaliação formativa; não substitui formação, aconselhamento técnico nem certificação.</p></section>`;
  }
  function renderKnowledgeCard(article) {
    return `<article class="knowledge-card"><span class="knowledge-category">${esc(knowledgeGroupFor(article))}</span><h2>${esc(article.title)}</h2><p>${esc(article.summary)}</p><button class="button soft small" data-action="open-knowledge-article" data-id="${esc(article.id)}">Ler guia <span aria-hidden="true">→</span></button></article>`;
  }
  function renderKnowledgeCards() {
    const articles = knowledgeEntries();
    const query = normalizeChatText(knowledgeQuery);
    const filtered = articles.filter(article => {
      const group = knowledgeGroupFor(article);
      const categoryMatch = knowledgeCategory === 'Todas' || group === knowledgeCategory;
      const searchable = normalizeChatText([article.title, article.summary, article.answer, article.category, group, ...(article.tags || []), ...(article.sections || []).flat(), ...knowledgeQuestionsFor(article)].join(' '));
      const searchableWords = searchable.split(' ');
      const queryWords = query.split(' ').filter(Boolean);
      return categoryMatch && (!query || queryWords.every(word => searchableWords.some(part => chatWordMatches(part, word))));
    });
    if (!filtered.length) return `<div class="empty-state"><div><strong>Não encontrei artigos com esses filtros</strong>Tenta outras palavras ou escolhe outra categoria.</div></div>`;
    if (knowledgeCategory !== 'Todas') return `<div class="knowledge-grid">${filtered.map(renderKnowledgeCard).join('')}</div>`;
    return knowledgeGroupCounts(filtered).map(group => {
      const groupArticles = filtered.filter(article => knowledgeGroupFor(article) === group.name);
      return `<section class="knowledge-group"><header class="knowledge-group-header"><h2>${esc(group.name)}</h2><span>${groupArticles.length} ${groupArticles.length === 1 ? 'guia' : 'guias'}</span></header><div class="knowledge-grid">${groupArticles.map(renderKnowledgeCard).join('')}</div></section>`;
    }).join('');
  }
  function renderMaterialCard(item) {
    return `<article class="material-card"><div class="material-card-top"><span class="knowledge-category">${esc(item.category)}</span><span class="material-guide-label">Guia MAIA</span></div><h2>${esc(item.title)}</h2><p class="material-summary">${esc(item.summary)}</p><details class="material-details"><summary>Ver opinião e critérios de compra<span aria-hidden="true">⌄</span></summary><div class="material-detail-body"><section><h3>Indicado para</h3><p>${esc(item.goodFor)}</p></section><section><h3>Vantagens a procurar</h3><ul>${item.advantages.map(point => `<li>${esc(point)}</li>`).join('')}</ul></section><section><h3>Antes de comprar</h3><p>${esc(item.check)}</p></section><aside><strong>Opinião geral MAIA</strong><p>${esc(item.opinion)}</p></aside><section class="material-video"><h3>Vídeo sobre o material</h3>${renderTopicVideoLink(item.title)}</section></div></details></article>`;
  }
  function filteredMaterialGuides() {
    const query = normalizeChatText(materialQuery);
    return MATERIAL_GUIDES.filter(item => {
      const categoryMatch = materialCategory === 'Todos' || item.category === materialCategory;
      const searchable = normalizeChatText([item.title, item.category, item.summary, item.goodFor, item.check, item.opinion, ...item.advantages].join(' '));
      return categoryMatch && (!query || query.split(' ').filter(Boolean).every(word => searchable.split(' ').some(part => chatWordMatches(part, word))));
    });
  }
  function renderMaterialResults() {
    const filtered = filteredMaterialGuides();
    return `<div id="material-results" aria-live="polite">${filtered.length ? `<div class="material-grid">${filtered.map(renderMaterialCard).join('')}</div>` : `<div class="empty-state"><div><strong>Não encontrei esse material</strong>Tenta outra palavra ou escolhe uma categoria diferente.</div></div>`}</div>`;
  }
  function renderMaterialLibrary() {
    const categories = ['Todos', ...new Set(MATERIAL_GUIDES.map(item => item.category))];
    return `<div class="material-intro"><span class="material-intro-icon">${icon('hive')}</span><div><strong>Guias de compra por tipo de equipamento</strong><p>Opiniões gerais da MAIA, sem avaliações inventadas de marcas ou preços. Confirma sempre medidas, compatibilidade e condições de utilização antes de comprar.</p></div></div>
      <label class="knowledge-search" for="material-search"><span aria-hidden="true">⌕</span><input id="material-search" type="search" value="${esc(materialQuery)}" placeholder="Pesquisar: proteção, quadros, extração…" autocomplete="off"><span class="sr-only">Pesquisar material apícola</span></label>
      <div class="knowledge-filters" role="group" aria-label="Filtrar material por categoria">${categories.map(category => { const count = category === 'Todos' ? MATERIAL_GUIDES.length : MATERIAL_GUIDES.filter(item => item.category === category).length; return `<button type="button" class="knowledge-filter ${materialCategory === category ? 'active' : ''}" data-material-category="${esc(category)}">${esc(category)}<span class="knowledge-filter-count">${count}</span></button>`; }).join('')}</div>
      ${renderMaterialResults()}
      <p class="material-disclaimer">Esta página apresenta critérios gerais por categoria, não análises de modelos específicos. Preços e disponibilidade dependem das lojas. Produtos veterinários e tratamentos não fazem parte deste guia.</p>`;
  }
  function renderKnowledge() {
    const categories = [{ name: 'Todas', count: knowledgeEntries().length }, ...knowledgeGroupCounts()];
    const isMaterials = knowledgeSection === 'materials';
    return `${pageHead('Biblioteca apícola', isMaterials ? 'Guias e opiniões gerais para escolher material apícola.' : 'Guias separados por doenças, pragas, maneio, produtos e outros temas.', `<span class="knowledge-count">${isMaterials ? `${MATERIAL_GUIDES.length} guias de compra` : `${knowledgeEntries().length} guias locais`}</span>`)}
      <div class="library-tabs" role="tablist" aria-label="Conteúdo da biblioteca"><button type="button" role="tab" aria-selected="${!isMaterials}" class="library-tab ${!isMaterials ? 'active' : ''}" data-knowledge-section="guides">Guias apícolas</button><button type="button" role="tab" aria-selected="${isMaterials}" class="library-tab ${isMaterials ? 'active' : ''}" data-knowledge-section="materials">Material apícola</button></div>
      ${isMaterials ? renderMaterialLibrary() : `<div class="knowledge-intro"><strong>Consulta rápida para o trabalho no apiário</strong><p>Pesquisa por tema ou usa o assistente MAIA. Os artigos resumem fontes técnicas e oficiais; confirma sempre recomendações locais atualizadas.</p></div>
      ${renderKnowledgeQuiz()}
      <label class="knowledge-search" for="knowledge-search"><span aria-hidden="true">⌕</span><input id="knowledge-search" type="search" value="${esc(knowledgeQuery)}" placeholder="Pesquisar: varroose, enxameação, mel…" autocomplete="off"><span class="sr-only">Pesquisar na biblioteca apícola</span></label>
      <div class="knowledge-filters" role="group" aria-label="Filtrar artigos por categoria">${categories.map(category => `<button type="button" class="knowledge-filter ${knowledgeCategory === category.name ? 'active' : ''}" data-knowledge-category="${esc(category.name)}">${esc(category.name)}<span class="knowledge-filter-count">${category.count}</span></button>`).join('')}</div>
      <div id="knowledge-results" aria-live="polite">${renderKnowledgeCards()}</div>
      <p class="knowledge-local-note">A biblioteca fica incluída no site e funciona sem ligação à internet. As referências oficiais abrem em novas páginas quando houver ligação.</p>`}`;
  }
  function renderKnowledgeArticle() {
    const article = knowledgeFor(selectedArticleId);
    if (!article) { view = 'knowledge'; return renderKnowledge(); }
    const sections = article.sections.map(([heading, text]) => `<section class="knowledge-section"><h2>${esc(heading)}</h2><p>${esc(text)}</p></section>`).join('');
    const questionButtons = knowledgeQuestionsFor(article).map(question => `<button type="button" class="knowledge-question" data-action="ask-knowledge-question" data-question="${esc(question)}">${esc(question)}<span aria-hidden="true">↗</span></button>`).join('');
    const refs = article.references.map(ref => `<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.label)} <span aria-hidden="true">↗</span></a>`).join('');
    return `${pageHead(article.title, `${knowledgeGroupFor(article)} · Guia de consulta`, `<button class="button" data-action="back-to-knowledge">← Voltar à biblioteca</button>`)}
      <article class="knowledge-article"><p class="knowledge-lead">${esc(article.summary)}</p>${sections}<section class="knowledge-video-section"><h2>Vídeos sobre este tema</h2><p>Encontra demonstrações e explicações em vídeo relacionadas com este guia.</p>${renderTopicVideoLink(article.title)}</section><aside class="knowledge-advice"><strong>Nota MAIA</strong><p>Este guia é informativo. Para diagnóstico, tratamentos, segurança ou obrigações legais, confirma as fontes oficiais e pede ajuda a um apicultor experiente ou técnico.</p></aside><section class="knowledge-prompts"><h2>Perguntas que podes fazer à MAIA</h2><p>Escolhe uma pergunta para a assistente procurar a resposta neste tema.</p><div>${questionButtons}</div></section><section class="knowledge-references"><h2>Fontes para aprofundar</h2><div>${refs}</div></section></article>`;
  }

  function renderApiaries() {
    const action = `<button class="button primary" data-action="add-apiary">${icon('plus')} Adicionar apiário</button>`;
    const cards = data.apiaries.map(apiary => {
      const hives = data.hives.filter(h => h.apiaryId === apiary.id);
      const lat = Number(apiary.latitude), lon = Number(apiary.longitude);
      const hasCoords = apiary.latitude !== '' && apiary.longitude !== '' && Number.isFinite(lat) && lat >= -90 && lat <= 90 && Number.isFinite(lon) && lon >= -180 && lon <= 180;
      const map = hasCoords
        ? `<div class="map-frame-wrap"><iframe class="map-frame" loading="lazy" title="Mapa de ${esc(apiary.name)}" src="https://www.openstreetmap.org/export/embed.html?bbox=${lon - .015}%2C${lat - .01}%2C${lon + .015}%2C${lat + .01}&layer=mapnik&marker=${lat}%2C${lon}"></iframe></div><p class="help-text"><a href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}" target="_blank" rel="noopener noreferrer">Abrir mapa maior ↗</a> · © OpenStreetMap</p>`
        : `<div class="empty-state map-empty"><div><strong>Sem coordenadas no mapa</strong>Edita o apiário e indica latitude e longitude para o mostrar.</div></div>`;
      return `<article class="card apiary-card"><div class="section-row" style="margin-top:0"><div><h2>${esc(apiary.name)}</h2><p>${esc(apiary.location || 'Localização por indicar')} · ${hives.length} colmeia${hives.length === 1 ? '' : 's'}</p></div><div class="apiary-actions"><button class="button small" data-action="edit-apiary" data-id="${esc(apiary.id)}">Editar</button><button class="button small danger" data-action="delete-apiary" data-id="${esc(apiary.id)}">Eliminar</button></div></div>${map}<div class="apiary-hives">${hives.length ? hives.map(h => `<button class="button small soft" data-action="hive-detail" data-id="${esc(h.identifier)}">${esc(h.identifier)} · ${esc(h.name)}</button>`).join('') : '<span class="help-text">Ainda não há colmeias associadas.</span>'}</div></article>`;
    }).join('');
    return `${pageHead('Apiários e mapa', 'Organiza os locais de trabalho, associa colmeias e guarda coordenadas.', action)}<div class="notice"><span class="notice-icon">i</span><div><strong>Mapa dos apiários</strong><p>O mapa usa coordenadas que tu indicas e OpenStreetMap. O mapa precisa de ligação à Internet; os restantes registos continuam disponíveis offline.</p></div></div>${cards || `<div class="empty-state"><div><strong>Ainda não há apiários</strong>Cria o primeiro local para depois associares as colmeias.<div style="margin-top:13px"><button class="button primary" data-action="add-apiary">${icon('plus')} Criar apiário</button></div></div></div>`}<section class="card apiary-unassigned"><h2>Colmeias sem apiário</h2><div class="apiary-hives">${data.hives.filter(h => !h.apiaryId || !apiaryFor(h.apiaryId)).map(h => `<button class="button small soft" data-action="hive-detail" data-id="${esc(h.identifier)}">${esc(h.identifier)} · ${esc(h.name)}</button>`).join('') || '<span class="help-text">Todas as colmeias estão associadas a um apiário.</span>'}</div></section>`;
  }

  function renderHarvests() {
    const options = data.hives.map(h => `<option value="${esc(h.identifier)}">${esc(h.identifier)} · ${esc(h.name)}</option>`).join('');
    const records = [...data.harvests].sort((a,b) => new Date(b.date)-new Date(a.date));
    const total = records.reduce((sum, item) => sum + (Number(item.kg) || 0), 0);
    const year = String(new Date().getFullYear());
    const yearTotal = records.filter(item => String(item.date || '').startsWith(year)).reduce((sum, item) => sum + (Number(item.kg) || 0), 0);
    return `${pageHead('Colheitas', 'Regista a produção real por data, colmeia e tipo de produto.')}
      <div class="grid stats-grid harvest-stats">${statCard('Total registado', `${num(total)}<small> kg</small>`, `${records.length} registo${records.length === 1 ? '' : 's'} guardado${records.length === 1 ? '' : 's'}`, 'weight')}${statCard(`Total em ${year}`, `${num(yearTotal)}<small> kg</small>`, 'Calculado a partir dos teus registos', 'export', true)}</div>
      <section class="card"><h2 style="margin:0 0 15px;font-size:.98rem">Adicionar colheita</h2><form id="harvest-form" class="form-grid"><div class="field"><label for="harvest-date">Data *</label><input id="harvest-date" type="date" value="${today()}" required></div><div class="field"><label for="harvest-hive">Colmeia</label><select id="harvest-hive"><option value="">Apiário / sem associação</option>${options}</select></div><div class="field"><label for="harvest-product">Produto</label><select id="harvest-product"><option>Mel</option><option>Pólen</option><option>Cera</option><option>Própolis</option><option>Outro</option></select></div><div class="field"><label for="harvest-kg">Quantidade (kg) *</label><input id="harvest-kg" type="number" min="0.01" max="10000" step="0.01" required placeholder="Ex.: 12.5"></div><div class="field full"><label for="harvest-notes">Notas</label><textarea id="harvest-notes" maxlength="500" placeholder="Lote, observações ou destino"></textarea></div><div class="field full form-actions"><button class="button primary" type="submit">Guardar colheita</button></div></form></section>
      <div class="section-row"><div><h2>Histórico de colheitas</h2><p>Os totais são a soma dos registos inseridos.</p></div></div>${records.length ? `<div class="table-wrap"><table><thead><tr><th>Data</th><th>Colmeia</th><th>Produto</th><th>Quantidade</th><th>Notas</th><th></th></tr></thead><tbody>${records.map(item => `<tr><td>${fmtDate(item.date)}</td><td>${esc(hiveLabel(item.hiveId))}</td><td>${esc(item.product)}</td><td>${num(item.kg,2)} kg</td><td>${esc(item.notes || '—')}</td><td><button class="icon-button" data-action="delete-harvest" data-id="${esc(item.id)}" aria-label="Eliminar registo de colheita">${icon('trash')}</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem colheitas registadas</strong>Adiciona os teus valores para acompanhares a produção ao longo do tempo.</div></div>`}`;
  }

  function renderAlertsPage() {
    const tasks = data.tasks.filter(t => !t.done && t.dueDate).sort((a,b) => String(a.dueDate).localeCompare(String(b.dueDate)));
    const checks = data.treatments.filter(t => t.nextCheck && t.nextCheck <= dayOffset(7)).sort((a,b) => String(a.nextCheck).localeCompare(String(b.nextCheck)));
    const permission = 'Notification' in window ? Notification.permission : 'unsupported';
    const notificationLabel = permission === 'granted' ? 'Notificações ativadas neste navegador' : permission === 'denied' ? 'Notificações bloqueadas nas definições do navegador' : permission === 'unsupported' ? 'Este navegador não suporta notificações' : 'Ativar notificações neste navegador';
    return `${pageHead('Alertas e lembretes', 'Limites de sensores, tarefas com data atingida e datas de acompanhamento.')}
      <div class="notice"><span class="notice-icon">i</span><div><strong>Os alertas usam os teus dados</strong><p>São calculados a partir de medições recebidas, limites que definires, tarefas abertas e datas que registares. Notificações aparecem apenas quando o site está aberto e este navegador as permite.</p></div><button class="button small" data-action="enable-alert-notifications" ${permission === 'granted' || permission === 'denied' || permission === 'unsupported' ? 'disabled' : ''}>${esc(notificationLabel)}</button></div>
      <section><div class="section-row"><h2>Alertas ativos</h2><button class="button small" data-view="settings">Configurar limites</button></div>${currentAlerts()}</section>
      <div class="two-col"><section><div class="section-row"><h2>Tarefas por concluir</h2></div>${tasks.length ? `<div class="table-wrap"><table><thead><tr><th>Data prevista</th><th>Tarefa</th><th>Colmeia</th><th>Estado</th></tr></thead><tbody>${tasks.map(t => `<tr><td>${fmtDate(t.dueDate)}${t.dueDate < today() ? ' · Atrasada' : ''}</td><td>${esc(t.title)}</td><td>${esc(hiveLabel(t.hiveId))}</td><td><button class="button small" data-action="toggle-task" data-id="${esc(t.id)}">Concluir</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem tarefas abertas</strong>As tarefas que criares aparecem aqui.</div></div>`}</section>
      <section><div class="section-row"><h2>Verificações de tratamentos</h2></div>${checks.length ? `<div class="table-wrap"><table><thead><tr><th>Data</th><th>Colmeia</th><th>Tipo</th><th>Produto</th></tr></thead><tbody>${checks.map(t => `<tr><td>${fmtDate(t.nextCheck)}${t.nextCheck < today() ? ' · Atrasada' : ''}</td><td>${esc(hiveLabel(t.hiveId))}</td><td>${esc(t.type)}</td><td>${esc(t.product || '—')}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem verificações próximas</strong>As datas registadas para os tratamentos aparecem aqui.</div></div>`}</section></div>`;
  }

  function dayOffset(days) { const date = new Date(); date.setDate(date.getDate() + days); return date.toISOString().slice(0,10); }

  function renderReports() {
    const totals = data.harvests.reduce((sum, item) => sum + (Number(item.kg) || 0), 0);
    return `${pageHead('Relatórios', 'Resumo dos registos e exportação para folha de cálculo ou PDF.', `<div class="report-actions"><button class="button" data-action="download-csv">Exportar CSV</button><button class="button primary" data-action="print-report">Imprimir / Guardar PDF</button></div>`)}
      <div id="report-content" class="report-page"><header class="report-title"><p class="eyebrow">MAIA · Gestão apícola</p><h1>Relatório do apiário</h1><p>Gerado em ${fmtDateTime(new Date().toISOString())}</p></header><div class="notice"><span class="notice-icon">i</span><div><strong>Origem dos dados</strong><p>Este relatório reúne os registos disponíveis neste navegador e as medições carregadas. Usa Exportar CSV para folha de cálculo ou Imprimir / Guardar PDF para criar um PDF.</p></div></div>
      <div class="grid stats-grid">${statCard('Apiários', data.apiaries.length, 'Locais registados', 'pin')}${statCard('Colmeias', data.hives.length, 'Colmeias registadas', 'hive')}${statCard('Visitas', data.visits.length, 'Registos de visita', 'visit')}${statCard('Medições', data.measurements.length, 'Leituras carregadas', 'sensor')}${statCard('Saúde', data.healthRecords.length, 'Observações de colónias', 'bee')}${statCard('Tratamentos', data.treatments.length, 'Intervenções registadas', 'task')}${statCard('Colheita total', `${num(totals)}<small> kg</small>`, 'Soma das quantidades registadas', 'weight', true)}</div>
      <div class="section-row"><h2>Resumo por apiário</h2></div>${data.apiaries.length ? `<div class="table-wrap"><table><thead><tr><th>Apiário</th><th>Localização</th><th>Colmeias</th><th>Visitas</th><th>Colheita (kg)</th></tr></thead><tbody>${data.apiaries.map(a => { const hs = data.hives.filter(h => h.apiaryId === a.id); const ids = new Set(hs.map(h => h.identifier)); const kg = data.harvests.filter(r => ids.has(r.hiveId)).reduce((s,r) => s + (Number(r.kg)||0),0); return `<tr><td>${esc(a.name)}</td><td>${esc(a.location || '—')}</td><td>${hs.length}</td><td>${data.visits.filter(v => ids.has(v.hiveId)).length}</td><td>${num(kg,2)}</td></tr>`; }).join('')}</tbody></table></div>` : `<div class="empty-state"><div><strong>Sem apiários para resumir</strong>Os dados gerais continuam disponíveis nas exportações.</div></div>`}
      <p class="help-text">Gerado em ${fmtDateTime(new Date().toISOString())}. Os números refletem apenas registos introduzidos na MAIA.</p></div>`;
  }

  function apiaryForm(existing = null) {
    const a = existing || {};
    openModal(existing ? 'Editar apiário' : 'Adicionar apiário', 'Guarda um local e, se quiseres, as coordenadas do mapa.', `<form id="apiary-form" class="form-grid"><div class="field full"><label for="apiary-name">Nome *</label><input id="apiary-name" maxlength="100" required value="${esc(a.name || '')}" placeholder="Ex.: Apiário da Serra"></div><div class="field full"><label for="apiary-location">Localização</label><input id="apiary-location" maxlength="160" value="${esc(a.location || '')}" placeholder="Localidade ou concelho"></div><div class="field"><label for="apiary-latitude">Latitude</label><input id="apiary-latitude" type="number" min="-90" max="90" step="any" value="${esc(a.latitude ?? '')}" placeholder="Ex.: 38.7223"></div><div class="field"><label for="apiary-longitude">Longitude</label><input id="apiary-longitude" type="number" min="-180" max="180" step="any" value="${esc(a.longitude ?? '')}" placeholder="Ex.: -9.1393"></div><div class="field full"><label for="apiary-notes">Notas</label><textarea id="apiary-notes" maxlength="500">${esc(a.notes || '')}</textarea></div><div class="field full form-actions"><button class="button" type="button" data-action="close-modal">Cancelar</button><button class="button primary" type="submit">${existing ? 'Guardar alterações' : 'Criar apiário'}</button></div></form>`);
    document.querySelector('#apiary-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const lat = document.querySelector('#apiary-latitude').value;
      const lon = document.querySelector('#apiary-longitude').value;
      if ((lat && !lon) || (!lat && lon)) { notify('Preenche latitude e longitude para mostrar o mapa.'); return; }
      const values = { name: document.querySelector('#apiary-name').value.trim(), location: document.querySelector('#apiary-location').value.trim(), latitude: lat === '' ? '' : Number(lat), longitude: lon === '' ? '' : Number(lon), notes: document.querySelector('#apiary-notes').value.trim() };
      if (existing) Object.assign(existing, values); else data.apiaries.push({ id: uid(), ...values, createdAt: new Date().toISOString() });
      persist(); closeModal(); render(); notify(existing ? 'Apiário atualizado.' : 'Apiário criado.');
    });
  }

  function hiveRecordForm(kind, hiveId) {
    const hive = hiveFor(hiveId);
    if (!hive) { notify('Não encontrei essa colmeia.'); return; }
    if (kind === 'health') {
      openModal('Observação de saúde', `Registo da colónia ${hive.identifier}.`, `<form id="health-form" class="form-grid"><div class="field"><label for="health-date">Data *</label><input id="health-date" type="date" value="${today()}" required></div><div class="field"><label for="health-queen">Rainha observada</label><select id="health-queen"><option>Não verificado</option><option>Observada</option><option>Não observada</option><option>Indícios de postura</option></select></div><div class="field"><label for="health-brood">Criação</label><select id="health-brood"><option>Não avaliada</option><option>Regular</option><option>Irregular</option><option>Não observada</option></select></div><div class="field"><label for="health-strength">Força da colónia</label><select id="health-strength"><option>Não avaliada</option><option>Forte</option><option>Moderada</option><option>Fraca</option></select></div><div class="field"><label for="health-reserves">Reservas</label><select id="health-reserves"><option>Não avaliadas</option><option>Adequadas</option><option>Baixas</option><option>Não observadas</option></select></div><div class="field full"><label for="health-notes">Observações *</label><textarea id="health-notes" maxlength="1000" required placeholder="Regista apenas o que observaste."></textarea></div><div class="field full form-actions"><button class="button" type="button" data-action="close-modal">Cancelar</button><button class="button primary" type="submit">Guardar observação</button></div></form>`);
      document.querySelector('#health-form')?.addEventListener('submit', event => { event.preventDefault(); data.healthRecords.push({ id: uid(), hiveId: hive.identifier, date: document.querySelector('#health-date').value, queen: document.querySelector('#health-queen').value, brood: document.querySelector('#health-brood').value, strength: document.querySelector('#health-strength').value, reserves: document.querySelector('#health-reserves').value, notes: document.querySelector('#health-notes').value.trim() }); persist(); closeModal(); render(); notify('Observação de saúde guardada.'); });
      return;
    }
    openModal('Tratamento e controlo', `Regista apenas a intervenção realizada e as datas indicadas pelo rótulo ou técnico.`, `<form id="treatment-form" class="form-grid"><div class="field"><label for="treatment-start">Data de início *</label><input id="treatment-start" type="date" value="${today()}" required></div><div class="field"><label for="treatment-type">Motivo / controlo *</label><select id="treatment-type"><option>Monitorização da Varroa</option><option>Tratamento sanitário</option><option>Outro controlo</option><option>Outra intervenção</option></select></div><div class="field"><label for="treatment-product">Produto ou método registado</label><input id="treatment-product" maxlength="120" placeholder="Opcional"></div><div class="field"><label for="treatment-lot">Lote / referência</label><input id="treatment-lot" maxlength="80" placeholder="Opcional"></div><div class="field"><label for="treatment-end">Data de fim (se aplicável)</label><input id="treatment-end" type="date"></div><div class="field"><label for="treatment-check">Próxima verificação</label><input id="treatment-check" type="date"></div><div class="field full"><label for="treatment-notes">Notas</label><textarea id="treatment-notes" maxlength="1000" placeholder="Observações; não registes uma dose fora das instruções oficiais."></textarea><small>A MAIA guarda o teu registo, mas não recomenda produto, dose nem calendário. Segue o rótulo autorizado e a orientação técnica.</small></div><div class="field full form-actions"><button class="button" type="button" data-action="close-modal">Cancelar</button><button class="button primary" type="submit">Guardar registo</button></div></form>`);
    document.querySelector('#treatment-form')?.addEventListener('submit', event => { event.preventDefault(); data.treatments.push({ id: uid(), hiveId: hive.identifier, startDate: document.querySelector('#treatment-start').value, type: document.querySelector('#treatment-type').value, product: document.querySelector('#treatment-product').value.trim(), lot: document.querySelector('#treatment-lot').value.trim(), endDate: document.querySelector('#treatment-end').value, nextCheck: document.querySelector('#treatment-check').value, notes: document.querySelector('#treatment-notes').value.trim() }); persist(); closeModal(); render(); notify('Registo de intervenção guardado.'); });
  }

  function csvCell(value) {
    let text = String(value ?? '');
    if (/^[=+@-]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
  }
  function downloadCsv() {
    const rows = [['Categoria','Data','Apiário','Colmeia','Detalhe','Valor','Notas']];
    const apiaryForHive = id => apiaryLabel(hiveFor(id)?.apiaryId);
    data.hives.forEach(h => rows.push(['Colmeia', h.installDate, apiaryLabel(h.apiaryId), h.identifier, h.name, '', h.notes]));
    data.visits.forEach(v => rows.push(['Visita', v.date, apiaryForHive(v.hiveId), hiveLabel(v.hiveId), v.type, '', v.notes]));
    data.tasks.forEach(t => rows.push(['Tarefa', t.dueDate, apiaryForHive(t.hiveId), hiveLabel(t.hiveId), `${t.title} (${t.done ? 'concluída' : 'por concluir'})`, '', t.notes]));
    data.healthRecords.forEach(r => rows.push(['Saúde', r.date, apiaryForHive(r.hiveId), hiveLabel(r.hiveId), `Rainha: ${r.queen}; criação: ${r.brood}; força: ${r.strength}; reservas: ${r.reserves}`, '', r.notes]));
    data.treatments.forEach(t => rows.push(['Intervenção', t.startDate, apiaryForHive(t.hiveId), hiveLabel(t.hiveId), `${t.type}; produto: ${t.product}; lote: ${t.lot}; fim: ${t.endDate}; verificação: ${t.nextCheck}`, '', t.notes]));
    data.harvests.forEach(h => rows.push(['Colheita', h.date, apiaryForHive(h.hiveId), hiveLabel(h.hiveId), h.product, `${h.kg} kg`, h.notes]));
    data.measurements.forEach(m => { const v = sensorValues(m); rows.push(['Medição', m.measuredAt, apiaryForHive(m.hiveId), hiveLabel(m.hiveId), 'Temperatura média °C / humidade média % / peso kg', `${average(v.tAll) ?? ''} / ${average(v.hAll) ?? ''} / ${v.weight ?? ''}`, '']); });
    const csv = '\ufeff' + rows.map(row => row.map(csvCell).join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = `maia-relatorio-${today()}.csv`; anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify('Relatório CSV transferido.');
  }

  function alertMessages() {
    const thresholds = data.settings.thresholds || {};
    const latest = latestMeasurements();
    const alerts = [];
    const set = value => value !== '' && value != null && Number.isFinite(Number(value));
    for (const record of latest) {
      const values = sensorValues(record), label = hiveLabel(record.hiveId), temp = average(values.tAll), humidity = average(values.hAll);
      if (set(thresholds.tempMax) && temp != null && temp > Number(thresholds.tempMax)) alerts.push(`${label}: temperatura acima do limite definido (${num(temp)} °C).`);
      if (set(thresholds.tempMin) && temp != null && temp < Number(thresholds.tempMin)) alerts.push(`${label}: temperatura abaixo do limite definido (${num(temp)} °C).`);
      if (set(thresholds.humidityMax) && humidity != null && humidity > Number(thresholds.humidityMax)) alerts.push(`${label}: humidade acima do limite definido (${num(humidity)} %).`);
      if (set(thresholds.humidityMin) && humidity != null && humidity < Number(thresholds.humidityMin)) alerts.push(`${label}: humidade abaixo do limite definido (${num(humidity)} %).`);
      if (set(thresholds.weightMin) && values.weight != null && values.weight < Number(thresholds.weightMin)) alerts.push(`${label}: peso abaixo do limite definido (${num(values.weight)} kg).`);
    }
    const overdue = data.tasks.filter(task => !task.done && task.dueDate && task.dueDate <= today()).length;
    if (overdue) alerts.unshift(`${overdue} tarefa${overdue === 1 ? '' : 's'} por concluir com data de execução atingida.`);
    for (const treatment of data.treatments.filter(item => item.nextCheck && item.nextCheck <= dayOffset(3))) {
      alerts.push(`${hiveLabel(treatment.hiveId)}: verificar o registo “${treatment.type}” até ${fmtDate(treatment.nextCheck)}.`);
    }
    return alerts;
  }
  function sendBrowserAlerts() {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const seen = new Set(data.settings.alertNotificationsSeen || []);
    let changed = false;
    for (const message of alertMessages()) {
      const key = `${today()}|${message}`;
      if (seen.has(key)) continue;
      try { new Notification('Alerta MAIA', { body: message, tag: key }); seen.add(key); changed = true; }
      catch (error) { console.warn('Não foi possível mostrar uma notificação MAIA:', error); }
    }
    if (changed) { data.settings.alertNotificationsSeen = [...seen].slice(-100); persist(); }
  }

  function renderPage() {
    switch (view) {
      case 'dashboard': return dashboardPage();
      case 'apiaries': return renderApiaries();
      case 'hives': return renderHives();
      case 'hive-detail': return renderHiveDetail();
      case 'monitoring': return renderMonitoring();
      case 'activities': return renderActivities();
      case 'harvests': return renderHarvests();
      case 'alerts': return renderAlertsPage();
      case 'reports': return renderReports();
      case 'camera': return renderCamera();
      case 'knowledge': return renderKnowledge();
      case 'knowledge-article': return renderKnowledgeArticle();
      case 'profile': return renderProfile();
      case 'settings': return renderSettings();
      default: return renderHome();
    }
  }
  function render() {
    renderTopbar();
    const app = document.querySelector('#app');
    app.innerHTML = view === 'home' ? renderHome() : panelShell(renderPage());
    bindPageEvents();
    bindCameraStream();
    setTheme(data.settings.theme);
    updateChatDisclosure();
    if (view === 'dashboard' && document.querySelector('#ipma-panel')?.open) void loadIpmaForecast();
    sendBrowserAlerts();
  }

  function openModal(title, subtitle, body) {
    const root = document.querySelector('#modal-root');
    root.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header class="modal-head"><div><h2>${esc(title)}</h2><p>${esc(subtitle)}</p></div><button class="modal-x" data-action="close-modal" aria-label="Fechar">×</button></header><div class="modal-body">${body}</div></section></div>`;
    root.querySelectorAll('[data-action="close-modal"]').forEach(button => {
      button.addEventListener('click', event => {
        if (button.classList.contains('modal-backdrop') && event.target !== button) return;
        event.preventDefault();
        event.stopPropagation();
        closeModal();
      });
    });
  }
  function closeModal() { document.querySelector('#modal-root').innerHTML = ''; }
  function hiveForm(existing = null) {
    const h = existing || {};
    const apiaryOptions = data.apiaries.map(a => `<option value="${esc(a.id)}" ${h.apiaryId === a.id ? 'selected' : ''}>${esc(a.name)}</option>`).join('');
    openModal(existing ? 'Editar colmeia' : 'Adicionar colmeia', 'Guarda os dados de identificação e localização.', `<form id="hive-form" class="form-grid"><input type="hidden" id="hive-original" value="${esc(h.identifier || '')}"><div class="field"><label for="hive-identifier">Identificação individual *</label><input id="hive-identifier" maxlength="30" required value="${esc(h.identifier || '')}" placeholder="Ex.: COL-01"></div><div class="field"><label for="hive-name">Nome ou tipo *</label><input id="hive-name" maxlength="70" required value="${esc(h.name || '')}" placeholder="Ex.: Lusitana"></div><div class="field"><label for="hive-apiary">Apiário</label><select id="hive-apiary"><option value="">Sem apiário atribuído</option>${apiaryOptions}</select></div><div class="field"><label for="hive-location">Localização da colmeia</label><input id="hive-location" maxlength="120" value="${esc(h.location || '')}" placeholder="Opcional"></div><div class="field"><label for="hive-install">Data de instalação</label><input id="hive-install" type="date" value="${esc(h.installDate || '')}"></div><div class="field full"><label for="hive-notes">Notas</label><textarea id="hive-notes" maxlength="500" placeholder="Observações sobre a colmeia">${esc(h.notes || '')}</textarea></div><div class="field full form-actions"><button class="button" type="button" data-action="close-modal">Cancelar</button><button class="button primary" type="submit">${existing ? 'Guardar alterações' : 'Adicionar colmeia'}</button></div></form>`);
    document.querySelector('#hive-form').addEventListener('submit', event => {
      event.preventDefault();
      const original = document.querySelector('#hive-original').value;
      const identifier = document.querySelector('#hive-identifier').value.trim().toUpperCase();
      if (data.hives.some(item => item.identifier.toUpperCase() === identifier && item.identifier !== original)) { notify('Já existe uma colmeia com essa identificação.'); return; }
      const values = { identifier, name: document.querySelector('#hive-name').value.trim(), apiaryId: document.querySelector('#hive-apiary').value, location: document.querySelector('#hive-location').value.trim(), installDate: document.querySelector('#hive-install').value, notes: document.querySelector('#hive-notes').value.trim() };
      if (existing) Object.assign(existing, values); else data.hives.push({ id: uid(), ...values, createdAt: new Date().toISOString() });
      persist(); closeModal(); render(); notify(existing ? 'Colmeia atualizada.' : 'Colmeia adicionada.');
    });
  }

  function parseSensorItem(raw) {
    const first = Array.isArray(raw.dht11) ? raw.dht11[0] : raw.dht11_1;
    const second = Array.isArray(raw.dht11) ? raw.dht11[1] : raw.dht11_2;
    const dht22 = raw.dht22 || {};
    const record = {
      id: uid(), hiveId: String(raw.hiveId || raw.hive || '').trim(), measuredAt: raw.measuredAt || raw.timestamp || raw.createdAt || new Date().toISOString(),
      dht11_1: { temperature: finiteOrNull(first?.temperature), humidity: finiteOrNull(first?.humidity) },
      dht11_2: { temperature: finiteOrNull(second?.temperature), humidity: finiteOrNull(second?.humidity) },
      dht22: { temperature: finiteOrNull(dht22.temperature), humidity: finiteOrNull(dht22.humidity) },
      weightKg: finiteOrNull(raw.weightKg ?? raw.weight)
    };
    const hasReading = [record.dht11_1.temperature, record.dht11_1.humidity, record.dht11_2.temperature, record.dht11_2.humidity, record.dht22.temperature, record.dht22.humidity, record.weightKg].some(v => v != null);
    return record.hiveId && hasReading ? record : null;
  }
  function finiteOrNull(value) { return value === null || value === undefined || value === '' || !Number.isFinite(Number(value)) ? null : Number(value); }
  async function syncMeasurements(silent = false) {
    const firebase = window.MAIAFirebase;
    if (!firebase?.isConfigured?.() || !firebase.getCurrentUser?.()) return;
    const url = data.settings.sensorUrl;
    if (!url) { sensorState = 'unconfigured'; return; }
    const wasConnected = sensorState === 'connected';
    sensorState = 'connecting';
    try {
      const response = await fetch(url, { cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`A API respondeu com o estado ${response.status}.`);
      const payload = await response.json();
      const incoming = Array.isArray(payload.measurements) ? payload.measurements : (payload.hiveId || payload.hive ? [payload] : []);
      if (!incoming.length) throw new Error('A resposta não contém uma lista "measurements".');
      let added = 0, changed = false;
      const newForCloud = [];
      for (const raw of incoming) {
        const item = parseSensorItem(raw);
        if (!item) continue;
        const key = `${item.hiveId}|${item.measuredAt}`;
        const previousIndex = data.measurements.findIndex(m => `${m.hiveId}|${m.measuredAt}` === key);
        if (previousIndex >= 0) {
          const previous = data.measurements[previousIndex];
          const replacement = { ...item, id: previous.id };
          if (JSON.stringify(previous) !== JSON.stringify(replacement)) { changed = true; newForCloud.push(item); }
          data.measurements[previousIndex] = replacement;
        } else { data.measurements.push(item); added++; changed = true; newForCloud.push(item); }
      }
      data.measurements = data.measurements.sort((a,b) => new Date(a.measuredAt) - new Date(b.measuredAt)).slice(-4000);
      if (newForCloud.length) {
        try { await firebase.saveMeasurements(newForCloud); }
        catch (error) { notify(`Leituras recebidas, mas não guardadas no Firebase: ${error.message}`); }
      }
      persist(); sensorState = 'connected';
      if (!silent) notify(added ? `${added} medição${added === 1 ? '' : 'ões'} recebida${added === 1 ? '' : 's'}.` : 'Dados sincronizados; sem novas medições.');
      const editing = document.activeElement?.matches('input,select,textarea');
      if ((changed || !wasConnected) && ['dashboard', 'monitoring', 'hive-detail'].includes(view) && !editing) render();
      else if (!wasConnected && view === 'settings' && !editing) render();
    } catch (error) {
      sensorState = 'error';
      if (!silent) notify(`Não foi possível ligar aos sensores: ${error.message}`);
      if (['dashboard', 'monitoring', 'hive-detail', 'settings'].includes(view) && !document.activeElement?.matches('input,select,textarea')) render();
    }
  }
  function startPolling() {
    clearInterval(pollTimer);
    if (!window.MAIAFirebase?.isConfigured?.() || !window.MAIAFirebase.getCurrentUser?.()) { sensorState = 'unconfigured'; return; }
    if (data.settings.sensorUrl) {
      syncMeasurements(true);
      pollTimer = setInterval(() => syncMeasurements(true), Math.max(10, Number(data.settings.pollSeconds) || 30) * 1000);
    } else { sensorState = 'unconfigured'; }
  }
  function bindCameraStream() {
    const img = document.querySelector('#camera-stream');
    if (!img) return;
    const status = document.querySelector('#camera-status-text');
    if (!data.settings.cameraUrl) { cameraState = 'unconfigured'; return; }
    img.onload = () => { cameraState = 'connected'; document.querySelector('#camera-empty')?.setAttribute('hidden', ''); if (status) status.textContent = 'Stream da ESP32-CAM disponível.'; };
    img.onerror = () => { cameraState = 'error'; document.querySelector('#camera-empty')?.removeAttribute('hidden'); if (status) status.textContent = 'Sem resposta do stream. Confirma o URL, o firmware e a rede.'; };
  }

  async function compressImage(file) {
    if (!file.type.startsWith('image/')) throw new Error('Escolhe um ficheiro de imagem.');
    if (file.size > 15 * 1024 * 1024) throw new Error('A imagem tem de ter menos de 15 MB.');
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas'); canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height); bitmap.close?.();
    return canvas.toDataURL('image/jpeg', .68);
  }

  function bindPageEvents() {
    document.querySelector('#ipma-panel')?.addEventListener('toggle', event => {
      if (event.currentTarget.open) void loadIpmaForecast();
    });
    document.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', event => {
      event.preventDefault();
      const targetView = el.dataset.view;
      if (targetView === 'hive-detail') { selectedHive = el.dataset.id; view = 'hive-detail'; }
      else { view = targetView; if (view === 'hives') selectedHive = null; }
      mobileNavOpen = false;
      render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
    document.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', async event => {
      event.preventDefault();
      const action = el.dataset.action, id = el.dataset.id;
      if (action === 'show-auth') {
        entryRequested = true;
        const user = window.MAIAFirebase?.getCurrentUser?.();
        if (user) {
          document.documentElement.dataset.authScreen = 'closed';
          view = 'dashboard';
          render();
          startPolling();
        } else {
          document.documentElement.dataset.authScreen = 'open';
          document.querySelector('#auth-email')?.focus({ preventScroll: true });
        }
      }
      if (action === 'menu') document.querySelector('#top-nav')?.classList.toggle('open');
      if (action === 'sidebar-toggle') {
        mobileNavOpen = !mobileNavOpen;
        const sidebar = document.querySelector('.sidebar');
        sidebar?.classList.toggle('open', mobileNavOpen);
        el.setAttribute('aria-expanded', String(mobileNavOpen));
      }
      if (action === 'theme-toggle') {
  setTheme(data.settings.theme === 'light' ? 'dark' : 'light');
  el.innerHTML = icon(data.settings.theme === 'dark' ? 'sun' : 'moon');
}
      if (action === 'add-hive') hiveForm();
      if (action === 'add-apiary') apiaryForm();
      if (action === 'edit-apiary') apiaryForm(apiaryFor(id));
      if (action === 'delete-apiary' && confirm('Eliminar este apiário? As colmeias ficam guardadas e passam a estar sem apiário associado.')) {
        data.apiaries = data.apiaries.filter(item => item.id !== id);
        data.hives.forEach(hive => { if (hive.apiaryId === id) hive.apiaryId = ''; });
        persist(); render(); notify('Apiário eliminado; as colmeias foram mantidas.');
      }
      if (action === 'add-health') hiveRecordForm('health', id);
      if (action === 'add-treatment') hiveRecordForm('treatment', id);
      if (action === 'delete-harvest' && confirm('Eliminar este registo de colheita?')) { data.harvests = data.harvests.filter(item => item.id !== id); persist(); render(); notify('Registo de colheita eliminado.'); }
      if (action === 'download-csv') downloadCsv();
      if (action === 'print-report') window.print();
      if (action === 'enable-alert-notifications') {
        if (!('Notification' in window)) { notify('Este navegador não suporta notificações.'); return; }
        try {
          const permission = await Notification.requestPermission();
          if (permission === 'granted') { sendBrowserAlerts(); notify('Notificações ativadas neste navegador.'); }
          else notify(permission === 'denied' ? 'O navegador bloqueou notificações. Podes alterá-lo nas permissões do site.' : 'Não foram autorizadas notificações.');
          if (view === 'alerts') render();
        } catch { notify('Não foi possível pedir permissão de notificações neste navegador.'); }
      }
      if (action === 'install-app') {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          deferredInstallPrompt = null;
          notify(choice?.outcome === 'accepted' ? 'A instalação da MAIA foi iniciada.' : 'Instalação cancelada.');
        } else notify('Abre o menu do navegador e escolhe “Instalar esta aplicação” ou “Adicionar ao ecrã principal”.');
      }
      if (action === 'edit-profile') editProfileForm();
      if (action === 'hive-detail') { selectedHive = id; view = 'hive-detail'; render(); }
      if (action === 'back-to-knowledge') { view = 'knowledge'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      if (action === 'start-knowledge-quiz') { knowledgeSection = 'guides'; knowledgeQuizStarted = true; knowledgeQuizSubmitted = false; render(); document.querySelector('.knowledge-quiz-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      if (action === 'close-knowledge-quiz') { knowledgeSection = 'guides'; knowledgeQuizStarted = false; knowledgeQuizSubmitted = false; render(); }
      if (action === 'ask-knowledge-question') {
        const panel = document.querySelector('#chat-panel');
        panel.hidden = false;
        document.querySelector('#chat-launcher').setAttribute('aria-expanded', 'true');
        sendChat(el.dataset.question);
      }
      if (action === 'edit-hive') hiveForm(hiveFor(id));
      if (action === 'delete-hive' && confirm(`Eliminar a colmeia ${id}? Os registos associados não serão apagados.`)) { data.hives = data.hives.filter(h => h.identifier !== id); persist(); view = 'hives'; render(); notify('Colmeia eliminada.'); }
      if (action === 'close-modal') closeModal();
      if (action === 'ipma-refresh') void loadIpmaForecast(true);
      if (action === 'sync') await syncMeasurements(false);
      if (action === 'toggle-task') { const task = data.tasks.find(t => t.id === id); if (task) task.done = !task.done; persist(); render(); }
      if (action === 'delete-task' && confirm('Eliminar esta tarefa?')) { data.tasks = data.tasks.filter(t => t.id !== id); persist(); render(); notify('Tarefa eliminada.'); }
      if (action === 'delete-visit' && confirm('Eliminar este registo de visita?')) { data.visits = data.visits.filter(v => v.id !== id); persist(); render(); notify('Visita eliminada.'); }
      if (action === 'delete-photo' && confirm('Eliminar esta fotografia guardada?')) { data.photos = data.photos.filter(p => p.id !== id); persist(); render(); notify('Fotografia eliminada.'); }
      if (action === 'export') exportData();
      if (action === 'logout') await window.MAIAFirebase?.signOut?.();
      if (action === 'test-firebase') {
        try { await window.MAIAFirebase?.testConnection?.(); notify('Ligação ao Cloud Firestore confirmada.'); }
        catch (error) { notify(`Não foi possível ligar ao Firestore: ${error.message}`); }
        if (view === 'settings') render();
      }
      if (action === 'clear-local' && confirm('Apagar apiários, colmeias, visitas, tarefas, saúde, tratamentos, colheitas, medições, fotografias, questionários e definições deste navegador?')) { Object.values(KEYS).forEach(k => localStorage.removeItem(k)); const userId = window.MAIAFirebase?.getCurrentUser?.()?.uid; if (userId) { localStorage.removeItem(`${KEYS.knowledgeQuiz}.${userId}`); localStorage.removeItem(`${KEYS.measurements}.${userId}`); } location.reload(); }
    }));

    document.querySelector('#monitor-hive')?.addEventListener('change', event => { selectedHive = event.target.value || null; render(); });
    document.querySelector('#ipma-place')?.addEventListener('change', event => {
      data.settings.ipmaLocation = event.target.value;
      persist();
      void loadIpmaForecast(true);
    });
    document.querySelectorAll('[data-knowledge-section]').forEach(button => button.addEventListener('click', () => {
      knowledgeSection = button.dataset.knowledgeSection === 'materials' ? 'materials' : 'guides';
      render();
    }));
    document.querySelector('#material-search')?.addEventListener('input', event => {
      materialQuery = event.target.value;
      const results = document.querySelector('#material-results');
      if (results) results.outerHTML = renderMaterialResults();
    });
    document.querySelectorAll('[data-material-category]').forEach(button => button.addEventListener('click', () => {
      materialCategory = button.dataset.materialCategory;
      document.querySelectorAll('[data-material-category]').forEach(item => item.classList.toggle('active', item.dataset.materialCategory === materialCategory));
      const results = document.querySelector('#material-results');
      if (results) results.outerHTML = renderMaterialResults();
    }));
    document.querySelector('#knowledge-search')?.addEventListener('input', event => {
      knowledgeQuery = event.target.value;
      const results = document.querySelector('#knowledge-results');
      if (results) results.innerHTML = renderKnowledgeCards();
      bindKnowledgeCardEvents();
    });
    document.querySelector('#knowledge-quiz-form')?.addEventListener('submit', async event => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const answers = KNOWLEDGE_QUIZ.map(question => {
        const selected = formData.get(question.id);
        return selected === null ? -1 : Number(selected);
      });
      if (answers.some(answer => !Number.isInteger(answer) || answer < 0 || answer > 3)) {
        notify('Responde a todas as perguntas antes de ver a nota.');
        return;
      }
      const score = answers.reduce((total, answer, index) => total + (answer === KNOWLEDGE_QUIZ[index].correct ? 2 : 0), 0);
      const completedAt = new Date().toISOString();
      knowledgeQuizResult = { version: 1, score, answers, completedAt };
      knowledgeQuizSubmitted = true;
      const userId = window.MAIAFirebase?.getCurrentUser?.()?.uid || 'local';
      try { localStorage.setItem(`${KEYS.knowledgeQuiz}.${userId}`, JSON.stringify(knowledgeQuizResult)); }
      catch (error) { console.warn('Não foi possível guardar localmente o resultado do questionário:', error); }
      render();
      notify(`Questionário concluído: ${score}/20.`);
      if (window.MAIAFirebase?.getCurrentUser?.()) {
        try { await window.MAIAFirebase.saveKnowledgeAssessment(knowledgeQuizResult); }
        catch (error) { notify('A nota ficou guardada neste dispositivo, mas não foi possível sincronizá-la com o Firestore.'); }
      }
    });
    document.querySelectorAll('[data-knowledge-category]').forEach(button => button.addEventListener('click', () => {
      knowledgeCategory = button.dataset.knowledgeCategory;
      document.querySelectorAll('[data-knowledge-category]').forEach(item => item.classList.toggle('active', item.dataset.knowledgeCategory === knowledgeCategory));
      const results = document.querySelector('#knowledge-results');
      if (results) results.innerHTML = renderKnowledgeCards();
      bindKnowledgeCardEvents();
    }));
    bindKnowledgeCardEvents();
    document.querySelector('#visit-form')?.addEventListener('submit', event => {
      event.preventDefault(); data.visits.push({ id: uid(), hiveId: document.querySelector('#visit-hive').value, date: document.querySelector('#visit-date').value, type: document.querySelector('#visit-type').value, notes: document.querySelector('#visit-notes').value.trim() });
      persist(); render(); notify('Visita guardada.');
    });
    document.querySelector('#task-form')?.addEventListener('submit', event => {
      event.preventDefault(); data.tasks.push({ id: uid(), hiveId: document.querySelector('#task-hive').value, title: document.querySelector('#task-title').value.trim(), dueDate: document.querySelector('#task-date').value, notes: document.querySelector('#task-notes').value.trim(), done: false, createdAt: new Date().toISOString() });
      persist(); render(); notify('Tarefa adicionada.');
    });
    document.querySelector('#harvest-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const kg = Number(document.querySelector('#harvest-kg').value);
      if (!Number.isFinite(kg) || kg <= 0) { notify('Indica uma quantidade superior a zero.'); return; }
      data.harvests.push({ id: uid(), date: document.querySelector('#harvest-date').value, hiveId: document.querySelector('#harvest-hive').value, product: document.querySelector('#harvest-product').value, kg, notes: document.querySelector('#harvest-notes').value.trim(), createdAt: new Date().toISOString() });
      persist(); render(); notify('Colheita guardada.');
    });
    document.querySelector('#sensor-settings-form')?.addEventListener('submit', event => {
      event.preventDefault(); data.settings.sensorUrl = document.querySelector('#sensor-url').value.trim(); data.settings.pollSeconds = Math.max(10, Math.min(3600, Number(document.querySelector('#poll-seconds').value) || 30)); persist(); startPolling(); render(); notify('Fonte de medições guardada.');
    });
    document.querySelector('#assistant-settings-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const endpoint = document.querySelector('#assistant-url').value.trim();
      if (endpoint) {
        let parsed;
        try { parsed = new URL(endpoint); } catch { notify('Indica um endereço válido.'); return; }
        const localHost = ['localhost', '127.0.0.1', '::1'].includes(parsed.hostname);
        if (parsed.protocol !== 'https:' && !localHost) { notify('Para proteger as mensagens, o serviço tem de usar HTTPS.'); return; }
      }
      data.settings.assistantUrl = endpoint;
      chatHistory = [];
      persist(); render();
      notify(data.settings.assistantUrl ? 'Endereço do assistente guardado.' : 'Assistente externo desligado; biblioteca local ativa.');
    });
    document.querySelector('#camera-settings-form')?.addEventListener('submit', event => {
      event.preventDefault(); data.settings.cameraUrl = document.querySelector('#camera-url').value.trim(); persist(); cameraState = data.settings.cameraUrl ? 'connecting' : 'unconfigured'; render(); notify('Endereço da câmara guardado.');
    });
    document.querySelector('#threshold-form')?.addEventListener('submit', event => {
      event.preventDefault(); const get = id => document.querySelector(id).value;
      data.settings.thresholds = { tempMin: get('#temp-min'), tempMax: get('#temp-max'), humidityMin: get('#hum-min'), humidityMax: get('#hum-max'), weightMin: get('#weight-min') };
      persist(); render(); notify('Limites de alerta guardados.');
    });
    document.querySelectorAll('input[name="theme"]').forEach(input => input.addEventListener('change', () => { setTheme(input.value); notify(`Tema ${input.value === 'dark' ? 'escuro' : 'claro'} aplicado.`); }));
    document.querySelector('#photo-form')?.addEventListener('submit', async event => {
      event.preventDefault(); const file = document.querySelector('#photo-file').files[0]; if (!file) return;
      try {
        const dataUrl = await compressImage(file);
        if (data.photos.length >= 12) throw new Error('O limite local é de 12 fotografias. Exporta os dados ou elimina imagens antigas.');
        data.photos.push({ id: uid(), hiveId: document.querySelector('#photo-hive').value, createdAt: document.querySelector('#photo-date').value || today(), note: document.querySelector('#photo-note').value.trim(), dataUrl });
        persist(); render(); notify('Fotografia guardada neste navegador.');
      } catch (error) { notify(error.message || 'Não foi possível guardar a imagem.'); }
    });
    document.querySelector('#import-file')?.addEventListener('change', async event => {
      const file = event.target.files[0]; if (!file) return;
      try {
        const imported = JSON.parse(await file.text());
        if (!Array.isArray(imported.hives) || !Array.isArray(imported.tasks) || !Array.isArray(imported.measurements)) throw new Error('A cópia não tem o formato esperado.');
        if (!confirm('Importar esta cópia e substituir os dados atuais?')) return;
        data.apiaries = imported.apiaries || []; data.hives = imported.hives; data.tasks = imported.tasks; data.visits = imported.visits || []; data.healthRecords = imported.healthRecords || []; data.treatments = imported.treatments || []; data.harvests = imported.harvests || []; data.measurements = imported.measurements; data.photos = imported.photos || []; data.settings = { ...data.settings, ...(imported.settings || {}) };
        persist(); setTheme(data.settings.theme); render(); startPolling(); notify('Cópia importada.');
      } catch (error) { notify(error.message || 'Não foi possível importar a cópia.'); }
      event.target.value = '';
    });
  }

  function bindKnowledgeCardEvents() {
    document.querySelectorAll('[data-action="open-knowledge-article"]').forEach(button => button.addEventListener('click', () => {
      selectedArticleId = button.dataset.id; view = 'knowledge-article'; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
  }

  function exportData() {
    const payload = { version: 2, exportedAt: new Date().toISOString(), apiaries: data.apiaries, hives: data.hives, visits: data.visits, tasks: data.tasks, healthRecords: data.healthRecords, treatments: data.treatments, harvests: data.harvests, measurements: data.measurements, photos: data.photos, settings: data.settings };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `maia-copia-${today()}.json`; a.click(); URL.revokeObjectURL(url); notify('Cópia de segurança exportada.');
  }

  // Assistente local: responde com informação do projeto e tópicos comuns de apicultura.
  // As respostas são mantidas dentro do navegador e não usam medições inventadas.
  function normalizeChatText(text) {
    return String(text).toLocaleLowerCase('pt-PT').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim().replace(/\babelas?\b/g, word => word === 'abela' ? 'abelha' : 'abelhas');
  }
  function measurementSummaryForChat(records) {
    return [...records].sort((a, b) => new Date(b.measuredAt) - new Date(a.measuredAt)).slice(0, 4).map(record => {
      const value = sensorValues(record);
      const pair = sensor => {
        if (!sensor || (sensor.temperature == null && sensor.humidity == null)) return null;
        return `T ${sensor.temperature == null ? '—' : `${num(sensor.temperature)} °C`}, H ${sensor.humidity == null ? '—' : `${num(sensor.humidity)} %`}`;
      };
      const parts = [];
      const d1 = pair(record.dht11_1), d2 = pair(record.dht11_2), d22 = pair(record.dht22);
      if (d1) parts.push(`DHT11 1: ${d1}`);
      if (d2) parts.push(`DHT11 2: ${d2}`);
      if (value.t11.length || value.h11.length) parts.push(`Média DHT11: ${value.t11.length ? `${num(average(value.t11))} °C` : '—'}, ${value.h11.length ? `${num(average(value.h11))} %` : '—'}`);
      if (d22) parts.push(`DHT22: ${d22}`);
      if (value.weight != null) parts.push(`Peso: ${num(value.weight)} kg`);
      return `${hiveLabel(record.hiveId)} · ${fmtDateTime(record.measuredAt)} — ${parts.join('; ') || 'sem valores válidos'}`;
    }).join('\n');
  }
  function chatWordMatches(left, right) {
    if (left === right) return true;
    if (left.length > 4 && right.length > 4 && (left + 's' === right || right + 's' === left)) return true;
    if (Math.abs(left.length - right.length) > 1 || Math.min(left.length, right.length) < 5) return false;
    let i = 0, j = 0, differences = 0;
    while (i < left.length && j < right.length) {
      if (left[i] === right[j]) { i++; j++; continue; }
      if (++differences > 1) return false;
      if (left.length > right.length) i++;
      else if (right.length > left.length) j++;
      else { i++; j++; }
    }
    return differences + (i < left.length || j < right.length ? 1 : 0) <= 1;
  }
  function matchKnowledgeArticles(question) {
    const q = normalizeChatText(question);
    const stopWords = new Set(['como', 'que', 'qual', 'quais', 'para', 'uma', 'por', 'das', 'dos', 'sobre', 'mais', 'posso', 'quero', 'saber', 'explica', 'faz', 'fazem', 'tem', 'têm', 'estao', 'está', 'sao', 'ser', 'de', 'da', 'do', 'e', 'em', 'a', 'o', 'as', 'os', 'abelha', 'abelhas']);
    const words = [...new Set(q.split(' ').filter(word => word.length > 2 && !stopWords.has(word)))];
    const scored = [];
    for (const article of knowledgeEntries()) {
      const title = normalizeChatText(article.title);
      const tags = (article.tags || []).map(normalizeChatText);
      const examples = knowledgeQuestionsFor(article).map(normalizeChatText);
      const summary = normalizeChatText(`${article.summary} ${knowledgeGroupFor(article)}`);
      const body = normalizeChatText(`${article.answer || ''} ${(article.sections || []).flat().join(' ')}`);
      const titleWords = title.split(' ');
      const tagWords = tags.flatMap(tag => tag.split(' '));
      const exampleWords = examples.flatMap(example => example.split(' '));
      const summaryWords = summary.split(' ');
      const bodyWords = body.split(' ');
      let score = 0;
      for (const tag of tags) if (tag.length > 2 && q.includes(tag)) score += tag.includes(' ') ? 7 : 4;
      for (const example of examples) if (example.length > 12 && q.includes(example)) score += 10;
      for (const word of words) {
        if (titleWords.some(part => chatWordMatches(part, word))) score += 5;
        if (tagWords.some(part => chatWordMatches(part, word))) score += 3;
        if (exampleWords.some(part => chatWordMatches(part, word))) score += 2;
        if (summaryWords.some(part => chatWordMatches(part, word))) score += 2;
        if (bodyWords.some(part => chatWordMatches(part, word))) score += 1;
      }
      if (score > 0) scored.push({ article, score });
    }
    return scored.sort((a, b) => b.score - a.score);
  }
  function classifyQuestionIntent(question) {
    const q = normalizeChatText(question);
    if (/^(o que e|que e|o que significa|define|quem e|qual e)/.test(q)) return 'definition';
    if (/\b(diferenca|comparar|comparacao|versus|entre)\b/.test(q)) return 'comparison';
    if (/\b(porque|por que|motivo|causa|razao)\b/.test(q)) return 'cause';
    if (/\b(quando|epoca|estacao|mes|altura do ano)\b/.test(q)) return 'timing';
    if (/\b(como|de que forma|maneira|passos|fazer|funciona)\b/.test(q)) return 'process';
    if (/\b(devo|posso|tratar|aplicar|ajuda|aconselhas|o que faco|o que fazer|perigoso|seguro)\b/.test(q)) return 'advice';
    return 'general';
  }
  function isFollowUpQuestion(question) {
    const q = normalizeChatText(question);
    return /^(e porque|e por que|e como|e quando|e depois|e isso|e nesse caso|e no inverno|e na primavera|como assim|explica melhor|podes explicar|mais detalhes|detalha|qual o motivo)/.test(q);
  }
  function knowledgeChatAnswer(article, question, related = []) {
    const intent = classifyQuestionIntent(question);
    const ignored = new Set(['como', 'onde', 'qual', 'quais', 'quando', 'porque', 'abelha', 'abelhas', 'colmeia', 'colmeias', 'esta', 'estao', 'fazer', 'funciona', 'ajudar', 'podes', 'quero', 'saber', 'sobre', 'mais', 'para', 'com', 'sem']);
    const qWords = [...new Set(normalizeChatText(question).split(' ').filter(word => word.length > 3 && !ignored.has(word)))];
    const details = (article.sections || []).map(([heading, text]) => {
      const searchable = normalizeChatText(`${heading} ${text}`).split(' ');
      const hits = qWords.filter(word => searchable.some(part => chatWordMatches(part, word))).length;
      const headingText = normalizeChatText(heading);
      const intentWords = {
        definition: ['o que e', 'funcao', 'fases', 'significa'],
        cause: ['porque', 'causa', 'importancia', 'risco', 'motivo'],
        timing: ['epoca', 'estacao', 'quando', 'inverno', 'primavera', 'outono', 'verao'],
        process: ['como', 'observa', 'durante', 'etapas', 'registo', 'recolha'],
        advice: ['orientacao', 'cuidados', 'seguranca', 'pedir', 'suspeita', 'agir', 'evitar']
      }[intent] || [];
      const priority = intentWords.some(word => headingText.includes(word)) ? 2 : 0;
      return { heading, text, hits, priority };
    }).sort((a, b) => (b.hits + b.priority) - (a.hits + a.priority)).slice(0, 2);
    const relevantDetails = details.some(section => section.hits > 0 || section.priority > 0)
      ? details.filter(section => section.hits > 0 || section.priority > 0)
      : (article.sections || []).slice(0, 1);
    const extra = relevantDetails.map(section => `${section.heading}: ${section.text}`).join('\n\n');
    const relatedArticle = related.find(item => item.score >= Math.max(4, Math.ceil((related[0]?.score || 0) * .6)))?.article;
    const relatedActions = relatedArticle ? [{ label: `Guia relacionado: ${relatedArticle.title}`, articleId: relatedArticle.id }] : [];
    return {
      text: `${article.answer}${extra ? `\n\n${extra}` : ''}\n\nConsulta o guia “${article.title}” para aprofundar.`,
      actions: [{ label: `Ler guia: ${article.title}`, articleId: article.id }, ...relatedActions]
    };
  }
  function chatReply(question) {
    const q = normalizeChatText(question);
    const go = (label, target) => [{ label, target }];
    const noSensors = !data.measurements.length;
    const latest = latestMeasurements();

    const followUp = isFollowUpQuestion(q);
    const explicitTopic = matchKnowledgeArticles(q)[0]?.score >= 4;
    if (followUp && lastKnowledgeArticleId && !explicitTopic) return knowledgeChatAnswer(knowledgeFor(lastKnowledgeArticleId), q);
    lastKnowledgeArticleId = null;

    if (/^(ola|oi|bom dia|boa tarde|boa noite|ola maia|ola assistente)$/.test(q)) {
      return { text: 'Olá! Em que posso ajudar? Posso falar sobre abelhas e apicultura, ou ajudar-te a usar o painel MAIA.', actions: go('Ver painel', 'dashboard') };
    }
    if ((q.includes('quantas') || q.includes('numero') || q.includes('total')) && (q.includes('colmeia') || q.includes('colmeias'))) {
      return { text: data.hives.length ? `Tens ${data.hives.length} colmeia${data.hives.length === 1 ? '' : 's'} registada${data.hives.length === 1 ? '' : 's'} na MAIA.` : 'Ainda não há colmeias registadas na MAIA. Podes criar a primeira na página Colmeias.', actions: go('Abrir colmeias', 'hives') };
    }
    if (q.includes('lista de colmeias') || q.includes('quais colmeias') || q.includes('minhas colmeias')) return { text: data.hives.length ? `Colmeias registadas: ${data.hives.map(h => `${h.identifier} (${h.name})`).join(', ')}.` : 'Ainda não há colmeias registadas.', actions: go('Abrir colmeias', 'hives') };
    if (q.includes('estado geral') || q.includes('estado do apiario') || q.includes('como esta o apiario')) return { text: !data.hives.length ? 'Ainda não há colmeias registadas. Depois de as adicionares, o painel acompanha a ligação e as medições recebidas.' : sensorState === 'connected' ? `A API está a enviar dados. Há ${data.hives.length} colmeia${data.hives.length === 1 ? '' : 's'} registada${data.hives.length === 1 ? '' : 's'}; consulta os valores recentes no painel.` : 'As colmeias estão registadas, mas a fonte de sensores ainda não está a enviar medições.' , actions: go('Abrir painel', 'dashboard') };
    if (q.includes('tarefa') && (q.includes('pendente') || q.includes('falta') || q.includes('quantas'))) {
      const pending = data.tasks.filter(t => !t.done);
      return { text: pending.length ? `Tens ${pending.length} tarefa${pending.length === 1 ? '' : 's'} por concluir${pending[0]?.title ? `; a próxima da lista é “${pending[0].title}”.` : '.'}` : 'Não tens tarefas por concluir registadas na MAIA.', actions: go('Abrir tarefas', 'activities') };
    }
    if ((q.includes('leitura') || q.includes('valores') || q.includes('medicao') || q.includes('agora') || q.includes('atual') || q.includes('qual') || q.includes('mostra')) && (q.includes('sensor') || q.includes('temperatura') || q.includes('humidade') || q.includes('peso') || q.includes('colmeia'))) {
      if (noSensors) return { text: 'Ainda não recebi medições reais, por isso não consigo indicar valores agora. Quando a API estiver ligada, posso resumir as leituras mais recentes por colmeia.', actions: go('Abrir definições', 'settings') };
      return { text: `Estas são as medições mais recentes que recebi:\n${measurementSummaryForChat(latest)}`, actions: go('Ver monitorização', 'monitoring') };
    }
    if (q.includes('adicionar') && (q.includes('colmeia') || q.includes('colmeias'))) return { text: 'Vai a Colmeias e escolhe “Adicionar colmeia”. Preenche a identificação individual e, se souberes, a localização e a data de instalação.', actions: go('Abrir colmeias', 'hives') };
    if (q.includes('sensor') || q.includes('dht') || q.includes('temperatura') || q.includes('humidade') || q.includes('umidade')) {
      if (q.includes('media') || q.includes('média')) return { text: 'A MAIA calcula a média dos dois DHT11 e mostra o DHT22 à parte. Também apresenta uma média geral com os sensores que tenham enviado valores. Neste momento, ' + (noSensors ? 'ainda não chegaram medições reais.' : 'há medições guardadas no histórico.'), actions: go('Abrir monitorização', 'monitoring') };
      if (q.includes('ideal') || q.includes('normal') || q.includes('certa')) return { text: 'Não há um único valor que sirva para todas as zonas da colmeia e épocas do ano. Compara leituras do mesmo sensor ao longo do tempo e interpreta-as com o estado da colónia. A MAIA não define limites automáticos por defeito; podes configurar limites nas definições.' , actions: go('Ver definições', 'settings') };
      if (q.includes('para que') || q.includes('funciona') || q.includes('o que e')) return { text: 'Os sensores DHT medem temperatura e humidade do ar. A MAIA apresenta individualmente os dois DHT11 e o DHT22, calcula a média dos dois DHT11 e guarda o histórico recebido pela API.' , actions: go('Abrir monitorização', 'monitoring') };
      return { text: noSensors ? 'Os sensores previstos são dois DHT11 e um DHT22. A MAIA só mostra temperatura e humidade depois de receber leituras reais pela API configurada; ainda não há dados ligados.' : 'Podes consultar os valores individuais dos DHT11 e do DHT22 e a média calculada na página Monitorização. As leituras mostradas vêm da fonte configurada.', actions: go('Abrir monitorização', 'monitoring') };
    }
    const knowledgeMatches = matchKnowledgeArticles(q);
    if (knowledgeMatches[0]?.score >= 4) {
      lastKnowledgeArticleId = knowledgeMatches[0].article.id;
      return knowledgeChatAnswer(knowledgeMatches[0].article, q, knowledgeMatches.slice(1));
    }
    if ((q.includes('abelha') || q.includes('abelhas') || q.includes('apicultura')) && knowledgeEntries().length) {
      const general = knowledgeFor('colonia') || knowledgeEntries()[0];
      lastKnowledgeArticleId = general.id;
      return knowledgeChatAnswer(general, q);
    }
    if (q.includes('peso') || q.includes('hx711') || q.includes('celula de carga')) {
      if (noSensors || !latest.some(r => sensorValues(r).weight != null)) return { text: 'O projeto prevê uma célula de carga com módulo HX711. Ainda não recebi uma leitura de peso; quando a API incluir “weightKg”, a MAIA guarda o histórico e mostra o gráfico.', actions: go('Ver monitorização', 'monitoring') };
      const weights = latest.map(sensorValues).map(v => v.weight).filter(v => v != null);
      return { text: `Há ${weights.length} leitura${weights.length === 1 ? '' : 's'} de peso na medição mais recente. O painel mostra o valor por colmeia e a evolução histórica.`, actions: go('Ver monitorização', 'monitoring') };
    }
    if (q.includes('abelha') || q.includes('abelhas') || q.includes('rainha') || q.includes('zangao') || q.includes('operaria') || q.includes('colonia')) {
      if (q.includes('varroa') || q.includes('acaro') || q.includes('acaros')) return { text: 'A varroa é um ácaro parasita que afeta as abelhas melíferas e pode enfraquecer a colónia. A vigilância deve ser feita por um apicultor experiente; tratamentos dependem das regras locais e devem seguir as indicações oficiais e do produto. Não apliques tratamentos sem orientação.' };
      if (q.includes('vespa') || q.includes('vespao') || q.includes('vespa asiatica') || q.includes('vespa velutina') || q.includes('traca')) return { text: 'A MAIA ainda não identifica automaticamente vespas ou traças nas imagens. Se suspeitares de uma praga ou encontrares um ninho, não o tentes remover: guarda distância e pede ajuda a um adulto experiente ou às entidades locais competentes.', actions: go('Abrir câmara e imagens', 'camera') };
      if (q.includes('morrer') || q.includes('morte') || q.includes('doente') || q.includes('doenca')) return { text: 'Há várias causas possíveis para o enfraquecimento ou morte de abelhas, e não é possível diagnosticar só por uma mensagem. Regista o que observas e pede ajuda a um apicultor experiente ou a um técnico apícola.' };
      if (q.includes('rainha') || q.includes('zangao') || q.includes('operaria')) return { text: 'Numa colónia de abelhas melíferas, a rainha põe ovos, as operárias fazem a maior parte do trabalho da colmeia e os zangãos têm um papel na reprodução. A quantidade e a atividade variam ao longo do ano. Queres saber mais sobre uma destas funções?'};
      if (q.includes('picada') || q.includes('ferrao') || q.includes('picar')) return { text: 'As abelhas podem picar quando se sentem ameaçadas. Mantém distância de um enxame ou colmeia e pede ajuda a um adulto experiente. Se alguém tiver dificuldade em respirar, inchaço rápido ou se sentir muito mal depois de uma picada, chama imediatamente os serviços de emergência.' };
      if (q.includes('poliniz')) return { text: 'Ao visitar flores, as abelhas transportam pólen entre flores e ajudam muitas plantas a formar frutos e sementes. A MAIA acompanha o apiário; não mede diretamente a polinização.' };
      if (q.includes('mel')) {
        if (q.includes('colheit') || q.includes('colher')) return { text: 'A altura da colheita depende da maturação do mel, da época e das regras locais. A decisão deve ser feita por um apicultor experiente, sem retirar as reservas de que a colónia precisa.' };
        if (q.includes('porque') || q.includes('por que')) return { text: 'As abelhas guardam mel nos favos como reserva de alimento para a colónia, sobretudo quando há menos flores disponíveis.' };
        return { text: 'O mel é produzido pelas abelhas a partir do néctar ou de outras secreções vegetais, que elas transformam e armazenam nos favos. A composição e o sabor dependem das plantas visitadas e da época.' };
      }
      if (q.includes('comem') || q.includes('alimentacao') || q.includes('alimento')) return { text: 'As abelhas adultas alimentam-se sobretudo de néctar e mel, e também recolhem pólen, que fornece nutrientes importantes. As necessidades da colónia variam com a época e a criação.' };
      if (q.includes('ciclo') || q.includes('ovo') || q.includes('larva') || q.includes('desenvolvimento')) return { text: 'O ciclo de vida passa por quatro fases: ovo, larva, pupa e abelha adulta. A alimentação e o tempo de desenvolvimento variam conforme o tipo de abelha e as condições da colónia.' };
      if (q.includes('inverno') || q.includes('frio')) return { text: 'No frio, as abelhas reduzem as saídas e agrupam-se para conservar calor. Evita abrir uma colmeia em tempo frio sem necessidade e pede orientação a um apicultor experiente.' };
      if (q.includes('enxame')) return { text: 'Um enxame pode parar temporariamente num local enquanto procura abrigo. Mantém distância, não tentes capturá-lo e contacta um apicultor experiente ou as entidades locais adequadas.' };
      if (q.includes('solitaria') || q.includes('solitarias') || q.includes('bumblebee') || q.includes('abelhao')) return { text: 'Nem todas as abelhas vivem em colónias. Muitas espécies são solitárias; os abelhões formam colónias menores e diferentes das colónias de abelhas melíferas. Todas podem contribuir para a polinização.' };
      if (q.includes('cera')) return { text: 'A cera é produzida pelas abelhas operárias e usada para construir os favos, onde a colónia guarda alimento e cria a criação.' };
      if (q.includes('propolis')) return { text: 'A própolis é uma mistura resinosa recolhida pelas abelhas em plantas e usada na colmeia para revestir e vedar pequenas zonas.' };
      if (q.includes('geleia real')) return { text: 'A geleia real é uma secreção produzida por abelhas operárias jovens e usada na alimentação das larvas e da rainha. Não é necessário consumi-la para cuidar de uma colónia.' };
      if (q.includes('cristal') || q.includes('cristalizar')) return { text: 'A cristalização do mel é um processo natural. A rapidez depende, entre outros fatores, da composição do mel e da temperatura de armazenamento.' };
      if (q.includes('alimentar') || q.includes('comida') || q.includes('falta de alimento')) return { text: 'A alimentação suplementar depende da época, das reservas e do estado da colónia. Não uses mel de origem desconhecida, que pode transmitir doenças; pede orientação a um apicultor experiente antes de intervir.' };
      if (q.includes('quanto vive') || q.includes('duracao de vida') || q.includes('vida da abelha')) return { text: 'A duração de vida depende do tipo de abelha e da época do ano. A rainha, as operárias e os zangãos têm ciclos diferentes; as operárias de verão e de inverno também podem viver períodos distintos.' };
      return { text: 'As abelhas vivem em colónias com diferentes funções e comunicam através de sinais e comportamentos. Posso explicar a rainha, as operárias, os zangãos, a polinização ou a organização da colmeia. Qual destes temas te interessa?' };
    }
    if (q.includes('arduino') || q.includes('esp32') || q.includes('hx711')) return { text: q.includes('esp32') ? 'No projeto MAIA, a ESP32-CAM pode disponibilizar imagens da colmeia. O endereço do stream depende do firmware. Para publicar leituras do Arduino Uno, é necessária uma ligação de rede ou um equipamento que funcione como ponte.' : 'O Arduino Uno lê os sensores ligados ao circuito. Para a MAIA receber esses valores pela rede, o Uno precisa de comunicar com uma ponte ou servidor; o HX711 é o módulo que permite ler a célula de carga.' , actions: go('Ver definições', 'settings') };
    if (q.includes('varroa') || q.includes('acaro') || q.includes('acaros')) return { text: 'A varroa é um ácaro parasita que afeta as abelhas melíferas e pode enfraquecer a colónia. A vigilância deve ser feita por um apicultor experiente; tratamentos dependem das regras locais e devem seguir as indicações oficiais e do produto. Não apliques tratamentos sem orientação.' };
    if (q.includes('vespa') || q.includes('vespas') || q.includes('vespao') || q.includes('vespa asiatica') || q.includes('vespa velutina') || q.includes('traca')) return { text: 'A MAIA ainda não identifica automaticamente vespas ou traças nas imagens. Se suspeitares de uma praga ou encontrares um ninho, não o tentes remover: guarda distância e pede ajuda a um adulto experiente ou às entidades locais competentes.', actions: go('Abrir câmara e imagens', 'camera') };
    if (q.includes('visita') || q.includes('observacao') || q.includes('intervencao')) return { text: 'Na página Visitas e tarefas podes registar a data, a colmeia, o tipo de visita e as observações. Assim, o histórico fica associado à colmeia escolhida.', actions: go('Registar visita', 'activities') };
    if (q.includes('tarefa') || q.includes('lembrete') || q.includes('conclu')) return { text: 'Em Visitas e tarefas podes criar uma tarefa com data prevista e colmeia associada. Depois marca-a como concluída quando terminares.', actions: go('Abrir tarefas', 'activities') };
    if (q.includes('camera') || q.includes('câmara') || q.includes('foto') || q.includes('imagem')) return { text: data.settings.cameraUrl ? 'A MAIA tem um endereço de stream configurado. Abre Câmara e imagens para consultar a ligação e guardar fotografias associadas a uma colmeia.' : 'A área da câmara está preparada para a ESP32-CAM, mas ainda não há um stream configurado. Adiciona o endereço nas Definições. As fotografias que carregares ficam guardadas neste navegador.', actions: go('Abrir câmara', 'camera') };
    if (q.includes('grafico') || q.includes('historico') || q.includes('histórico') || q.includes('medicao') || q.includes('mediçao')) return { text: noSensors ? 'Ainda não há medições reais para desenhar gráficos. Quando a API enviar dados com data e hora, a MAIA guarda o histórico e apresenta a evolução.' : 'O histórico e os gráficos estão na página Monitorização. Podes filtrar por colmeia para ver as medições individuais.', actions: go('Ver histórico', 'monitoring') };
    if (q.includes('api') || q.includes('wifi') || q.includes('ligacao') || q.includes('ligar sensor') || q.includes('configurar')) return { text: 'Para ligar os dados, abre Definições e indica o URL de uma API que envie JSON com o identificador da colmeia, data/hora, leituras dos dois DHT11, DHT22 e peso. O Arduino Uno precisa de uma ponte de rede; a ESP32-CAM precisa de um firmware que disponibilize o stream.', actions: go('Abrir definições', 'settings') };
    if (q.includes('tema') || q.includes('escuro') || q.includes('claro')) return { text: 'Podes escolher o tema claro ou escuro em Definições. A preferência fica guardada neste navegador.', actions: go('Abrir definições', 'settings') };
    if (q.includes('maia') || q.includes('o que fazes') || q.includes('ajuda')) return { text: `A MAIA ajuda a organizar colmeias, acompanhar medições reais, registar visitas e tarefas e guardar imagens. Neste navegador tens ${data.hives.length} colmeia${data.hives.length === 1 ? '' : 's'} registada${data.hives.length === 1 ? '' : 's'}.` , actions: go('Ir ao painel', 'dashboard') };
    return { text: 'Ainda não encontrei um guia específico para essa pergunta. A biblioteca MAIA cobre biologia, rainhas, operárias, zangãos, polinização, comportamento, maneio sazonal, alimentação, visitas, doenças, pragas, segurança, mel, outros produtos apícolas, sensores e regras em Portugal. Experimenta reformular com o nome do tema.' };
  }
  function addChatBubble(role, text, actions = []) {
    const list = document.querySelector('#chat-messages');
    const bubble = document.createElement('div'); bubble.className = `chat-message ${role}`;
    const p = document.createElement('p'); p.textContent = text; bubble.append(p); list.append(bubble);
    if (actions.length) {
      const row = document.createElement('div'); row.className = 'chat-actions';
      for (const action of actions) {
        const button = document.createElement('button'); button.type = 'button'; button.textContent = action.label;
        button.addEventListener('click', () => {
          if (action.articleId) { selectedArticleId = action.articleId; view = 'knowledge-article'; }
          else { view = action.target; if (view === 'hives') selectedHive = null; }
          render(); window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        row.append(button);
      }
      list.append(row);
    }
    list.scrollTop = list.scrollHeight;
  }
  function isMAIAFeatureQuestion(question) {
    const q = normalizeChatText(question);
    const panelWords = ['sensor', 'dht', 'hx711', 'arduino', 'esp32', 'camera', 'fotografia', 'imagem', 'visita', 'tarefa', 'tema', 'definicoes', 'painel', 'monitorizacao', 'grafico', 'historico', 'wifi', 'api'];
    const asksForProjectData = /(quantas|numero|total|minhas|lista|estado|medicao|leitura|valor|agora|atual|mostrar|mostra|configurar|ligar|adicionar|criar|registar|registar|onde|como uso|como utilizo)/.test(q);
    return asksForProjectData && panelWords.some(word => q.includes(word));
  }
  async function fetchAssistantAnswer(question) {
    const url = String(data.settings.assistantUrl || '').trim();
    if (!url) return null;
    const match = matchKnowledgeArticles(question)[0];
    const article = match?.score >= 4 ? match.article : null;
    const knowledgeContext = article
      ? `Guia local relacionado: ${article.title}\n${article.summary}\n${article.answer}\n${article.sections.map(([heading, body]) => `${heading}: ${body}`).join('\n')}`
      : 'A biblioteca local não encontrou um guia específico para esta pergunta.';
    const system = 'És a assistente MAIA. Responde sempre em português de Portugal, com linguagem simples e clara. Interpreta a intenção da pergunta antes de responder e usa o contexto recente da conversa quando for relevante. O tema é apicultura, abelhas, apiários e utilização da plataforma MAIA. Podes responder a perguntas gerais de apicultura; se a pergunta sair do tema, explica isso com educação. Distingue factos gerais de dados reais do apiário: não inventes medições, diagnósticos, citações nem ligações. Para doenças, pragas, medicamentos, pesticidas ou regras legais, não diagnostiques nem indiques doses ou métodos perigosos; explica limites e orienta para a DGAV ou um técnico apícola. Se houver risco físico, recomenda manter distância e pedir ajuda a um adulto experiente. Se não souberes, admite a incerteza.';
    const history = chatHistory.slice(-8);
    const messages = [
      { role: 'system', content: system },
      { role: 'system', content: `Contexto de referência MAIA:\n${knowledgeContext}` },
      ...history
    ];
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, messages }),
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`O serviço respondeu com o estado ${response.status}.`);
      const payload = await response.json();
      const answer = payload.answer || payload.reply || payload.choices?.[0]?.message?.content;
      if (typeof answer !== 'string' || !answer.trim()) throw new Error('O serviço não devolveu uma resposta em texto.');
      return answer.trim().slice(0, 6000);
    } finally {
      clearTimeout(timeout);
    }
  }
  async function sendChat(text) {
    const clean = String(text || '').trim();
    if (!clean || chatBusy) return;
    chatBusy = true;
    const input = document.querySelector('#chat-input');
    const sendButton = document.querySelector('#chat-form button');
    input.disabled = true; sendButton.disabled = true;
    addChatBubble('user', clean);
    chatHistory.push({ role: 'user', content: clean });
    const list = document.querySelector('#chat-messages');
    const typing = document.createElement('div'); typing.className = 'chat-message assistant chat-typing'; typing.setAttribute('aria-label', 'A preparar resposta'); typing.innerHTML = '<i></i><i></i><i></i>'; list.append(typing); list.scrollTop = list.scrollHeight;
    try {
      await new Promise(resolve => setTimeout(resolve, 220));
      let answer = null;
      let remoteFailed = false;
      if (data.settings.assistantUrl && !isMAIAFeatureQuestion(clean)) {
        try { answer = await fetchAssistantAnswer(clean); }
        catch { remoteFailed = true; }
      }
      if (answer) {
        const match = matchKnowledgeArticles(clean)[0];
        const actions = match?.score >= 4 ? [{ label: `Ler guia: ${match.article.title}`, articleId: match.article.id }] : [];
        if (match?.score >= 4) lastKnowledgeArticleId = match.article.id;
        addChatBubble('assistant', answer, actions);
      } else {
        const local = chatReply(clean);
        const responseText = remoteFailed ? `${local.text}\n\nNão consegui contactar o serviço de IA; esta resposta vem apenas da biblioteca local.` : local.text;
        addChatBubble('assistant', responseText, local.actions || []);
        answer = responseText;
      }
      chatHistory.push({ role: 'assistant', content: answer });
      chatHistory = chatHistory.slice(-12);
    } finally {
      typing.remove();
      chatBusy = false;
      input.disabled = false; sendButton.disabled = false;
      input.focus();
    }
  }
  const chatLauncher = document.querySelector('#chat-launcher');
  const chatPanel = document.querySelector('#chat-panel');
  chatLauncher.addEventListener('click', () => {
    const opening = chatPanel.hidden;
    chatPanel.hidden = !opening;
    chatLauncher.setAttribute('aria-expanded', String(opening));
    if (opening) document.querySelector('#chat-input').focus();
  });
  document.querySelector('#chat-close').addEventListener('click', () => { chatPanel.hidden = true; chatLauncher.setAttribute('aria-expanded', 'false'); chatLauncher.focus(); });
  document.querySelector('#chat-form').addEventListener('submit', event => {
    event.preventDefault(); const input = document.querySelector('#chat-input'); const text = input.value; input.value = ''; sendChat(text);
  });
  document.querySelectorAll('[data-chat-suggestion]').forEach(button => button.addEventListener('click', () => sendChat(button.dataset.chatSuggestion)));

  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
  async function applyFirebaseUser(user) {
    if (!user) {
      const sessionEnded = hadSignedInSession;
      hadSignedInSession = false;
      activeFirebaseUserId = null;
      beekeeperProfile = {};
      knowledgeQuizResult = null;
      knowledgeQuizStarted = false;
      knowledgeQuizSubmitted = false;
      clearInterval(pollTimer);
      pollTimer = null;
      sensorState = 'unconfigured';
      data.measurements = [];

      if (sessionEnded) {
        entryRequested = false;
        view = 'home';
        document.documentElement.dataset.authScreen = 'closed';
        render();
      }
      return;
    }

    hadSignedInSession = true;
    if (activeFirebaseUserId === user.uid) return;

    activeFirebaseUserId = user.uid;
    knowledgeQuizStarted = false;
    knowledgeQuizSubmitted = false;
    knowledgeQuizResult = readJSON(`${KEYS.knowledgeQuiz}.${user.uid}`, null);

    try {
      const accountData = await window.MAIAFirebase?.getUserData?.() || {};
      beekeeperProfile = accountData.profile || {};
      const cloudResult = accountData.knowledgeAssessment || null;
      const localTime = Date.parse(knowledgeQuizResult?.completedAt || '') || 0;
      const cloudTime = Date.parse(cloudResult?.completedAt || '') || 0;
      if (cloudResult && cloudTime >= localTime) {
        knowledgeQuizResult = cloudResult;
        localStorage.setItem(`${KEYS.knowledgeQuiz}.${user.uid}`, JSON.stringify(cloudResult));
      }
    } catch (error) {
      beekeeperProfile = {};
      console.warn('Não foi possível carregar o perfil do apicultor:', error);
    }

    try {
      const cached = readJSON(`${KEYS.measurements}.${user.uid}`, []);
      const cloud = await window.MAIAFirebase.getMeasurements(4000);
      const byKey = new Map();

      for (const item of [...cached, ...cloud]) {
        byKey.set(`${item.hiveId}|${item.measuredAt}`, item);
      }

      data.measurements = [...byKey.values()]
        .sort((a, b) => new Date(a.measuredAt) - new Date(b.measuredAt))
        .slice(-4000);

      persist();
    } catch (error) {
      data.measurements = readJSON(`${KEYS.measurements}.${user.uid}`, []);
      notify(`Não foi possível carregar medições do Firebase: ${error.message}`);
    }

    if (entryRequested) {
      document.documentElement.dataset.authScreen = 'closed';
      view = 'dashboard';
      render();
      startPolling();
    }
  }
  window.addEventListener('maia:profile-updated', event => {
    beekeeperProfile = event.detail?.profile || {};
    if (view === 'settings' || view === 'profile') render();
  });
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    const status = document.querySelector('#pwa-status');
    if (status) status.textContent = 'A instalação está disponível neste navegador. Usa o botão “Instalar MAIA”.';
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    const status = document.querySelector('#pwa-status');
    if (status) status.textContent = 'A MAIA foi instalada neste dispositivo.';
    notify('A MAIA foi instalada.');
  });
  window.addEventListener('maia:auth-state', event => { void applyFirebaseUser(event.detail?.user || null); });
  window.MAIAFirebaseReady?.then(firebase => {
    if (firebase?.getCurrentUser?.()) void applyFirebaseUser(firebase.getCurrentUser());
  });
  document.querySelector('#auth-back')?.addEventListener('click', () => {
    entryRequested = false;
    document.documentElement.dataset.authScreen = 'closed';
    view = 'home';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.documentElement.dataset.theme = data.settings.theme;
  render();
})();

