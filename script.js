/* ================================================
   SCRIPT.JS — Gestión de Adquisiciones Presentation
   ================================================ */

const TOTAL_SLIDES = 9;
let currentIndex = 1;
let isAnimating = false;

// ─── Modal Data Mapping ─────────────────────────
const modalData = {
  // Conceptos
  'adquisicion': {
    badge: 'Concepto clave',
    title: 'Adquisición',
    desc: 'Es el proceso formal de obtener bienes, servicios o productos de origen externo al equipo del proyecto. Permite cubrir carencias técnicas o de recursos materiales que la empresa no posee internamente.',
    example: 'Para construir un edificio, la constructora adquiere el servicio de cimentación y los materiales de concreto a proveedores especializados externos.',
    img: 'img_conceptos.png'
  },
  'proveedor': {
    badge: 'Concepto clave',
    title: 'Proveedor',
    desc: 'Es la entidad, empresa o individuo independiente contratado para suministrar los productos o servicios necesarios. Se selecciona bajo rigurosos criterios de calidad, precio y cumplimiento.',
    example: 'Una fábrica de ropa contrata a un distribuidor de hilos y botones de alta resistencia como su proveedor principal.',
    img: 'img_conceptos.png'
  },
  'contrato': {
    badge: 'Concepto clave',
    title: 'Contrato',
    desc: 'Un acuerdo formal de carácter legal y vinculante que une a dos o más partes. En este se definen explícitamente los alcances, responsabilidades, costos, plazos de entrega, penalizaciones y formas de pago.',
    example: 'Documento firmado ante notario que establece que el desarrollador entregará la app móvil en 90 días por un valor total de $15.000.000.',
    img: 'img_conceptos.png'
  },
  'compra': {
    badge: 'Concepto clave',
    title: 'Compra',
    desc: 'La transacción u operación comercial propiamente dicha, mediante la cual se concreta el intercambio de dinero por un bien o servicio determinado tras cumplir el ciclo de selección y negociación.',
    example: 'El área de compras genera y envía la orden de compra aprobada para adquirir 5 licencias de software de diseño gráfico.',
    img: 'img_conceptos.png'
  },

  // Importancia
  'imp-calidad': {
    badge: 'Beneficio',
    title: 'Calidad Garantizada',
    desc: 'Al gestionar correctamente las adquisiciones se definen estándares y requerimientos técnicos estrictos antes de comprar. Esto asegura que el entregable final cumpla con los estándares deseados.',
    example: 'Exigir certificados ISO a los proveedores de tuberías para garantizar la durabilidad de una red hidráulica.',
    img: 'imp_calidad.png'
  },
  'imp-costos': {
    badge: 'Beneficio',
    title: 'Control de Costos',
    desc: 'Permite realizar cotizaciones competitivas, comparar precios en el mercado y negociar acuerdos económicos óptimos para evitar sobrecostos o cobros inesperados.',
    example: 'Comparar tres propuestas de hosting y seleccionar un plan corporativo que reduce el presupuesto anual de TI en un 15%.',
    img: 'imp_costos.png'
  },
  'imp-riesgos': {
    badge: 'Beneficio',
    title: 'Reducción de Riesgos',
    desc: 'El contrato actúa como escudo legal. Transfiere riesgos operativos del proyecto hacia el proveedor, protegiendo al cliente ante retrasos, fallas técnicas o incumplimientos.',
    example: 'Incluir una cláusula que obliga al proveedor a pagar una multa diaria si la entrega de la maquinaria se retrasa.',
    img: 'imp_riesgos.png'
  },
  'imp-tiempo': {
    badge: 'Beneficio',
    title: 'Entrega a Tiempo',
    desc: 'Asegura que los materiales o servicios ingresen al proyecto justo cuando se necesitan según el cronograma, evitando paradas de mano de obra.',
    example: 'Programar la entrega de ladrillos exactamente el día que se finaliza la cimentación de la casa.',
    img: 'imp_tiempo.png'
  },
  'imp-objetivos': {
    badge: 'Beneficio',
    title: 'Cumplimiento de Objetivos',
    desc: 'Alinea los entregables de los subcontratistas externos directamente con la visión y metas estratégicas del proyecto del cliente.',
    example: 'Contratar a un experto en ciberseguridad para garantizar que el nuevo sistema bancario sea 100% seguro.',
    img: 'imp_objetivos.png'
  },

  // Pasos Proceso de Compras
  'paso1': {
    badge: 'Paso 1 · Proceso',
    title: 'Identificar la necesidad',
    desc: 'Se realiza un análisis interno para definir qué recursos hacen falta y que no pueden fabricarse en la propia empresa. Se redactan especificaciones técnicas claras.',
    example: 'Una constructora determina que no cuenta con maquinaria para excavación profunda y necesita arrendar una retroexcavadora con operador.',
    img: 'img_proceso.png'
  },
  'paso2': {
    badge: 'Paso 2 · Proceso',
    title: 'Buscar proveedores',
    desc: 'Se investiga el mercado nacional e internacional buscando empresas con buena reputación y capacidad técnica para solventar el requerimiento.',
    example: 'Buscar en directorios industriales y páginas web a 5 empresas autorizadas que alquilen maquinaria pesada en la región.',
    img: 'img_proceso.png'
  },
  'paso3': {
    badge: 'Paso 3 · Proceso',
    title: 'Solicitar cotizaciones',
    desc: 'Se envía un documento formal de solicitud (RFP / RFQ) a los proveedores preseleccionados para que presenten sus ofertas con precios, plazos y garantías.',
    example: 'Enviar un correo a las empresas de maquinaria solicitando precio de alquiler por día y costos de transporte.',
    img: 'img_proceso.png'
  },
  'paso4': {
    badge: 'Paso 4 · Proceso',
    title: 'Evaluar propuestas',
    desc: 'Se realiza un cuadro comparativo donde se califican diversos factores: no solo el precio, sino experiencia, disponibilidad y soporte técnico posventa.',
    example: 'Ponderar propuestas: Empresa A cobra $1M/día (experta), Empresa B cobra $800k/día (nueva) y elegir la opción óptima.',
    img: 'img_proceso.png'
  },
  'paso5': {
    badge: 'Paso 5 · Proceso',
    title: 'Seleccionar proveedor',
    desc: 'Se toma la decisión final y se adjudica la compra al proveedor que obtuvo la mejor calificación técnica y financiera.',
    example: 'Elegir a la constructora A por poseer la maquinaria más moderna y seguro de accidentes incluido.',
    img: 'img_proceso.png'
  },
  'paso6': {
    badge: 'Paso 6 · Proceso',
    title: 'Firmar el contrato',
    desc: 'Se redacta y legaliza el acuerdo legal, asegurando las firmas de los representantes autorizados de ambas empresas para formalizar el inicio del servicio.',
    example: 'Firma de contrato de arrendamiento definiendo pagos mensuales y penalidades por fallas mecánicas.',
    img: 'img_proceso.png'
  },
  'paso7': {
    badge: 'Paso 7 · Proceso',
    title: 'Recibir y verificar',
    desc: 'Se hace la recepción de los bienes o el servicio, y mediante pruebas técnicas se corrobora que cumpla exactamente con lo prometido en el contrato.',
    example: 'Revisar la retroexcavadora a su llegada y firmar el acta de conformidad de entrega.',
    img: 'img_proceso.png'
  },

  // Ejemplos Prácticos
  'ej-necesidad': {
    badge: 'Ejemplo Práctico',
    title: '1. Identificación de Necesidad',
    desc: 'La universidad define que para equipar su nueva sala de sistemas requiere adquirir exactamente 10 computadores de escritorio con características específicas.',
    example: 'Computadores con procesador Core i5 de última generación, 16GB de RAM y SSD de 512GB.',
    img: 'img_proceso.png'
  },
  'ej-cotizacion': {
    badge: 'Ejemplo Práctico',
    title: '2 y 3. Búsqueda y Cotizaciones',
    desc: 'El departamento de compras envía un pliego de condiciones a 4 distribuidores autorizados de marcas tecnológicas reconocidas en el país.',
    example: 'Se solicitan cotizaciones de equipos que cumplan las especificaciones exactas.',
    img: 'img_proceso.png'
  },
  'ej-comparar': {
    badge: 'Ejemplo Práctico',
    title: '4. Comparar Opciones',
    desc: 'Se analizan las cotizaciones en una matriz de decisión, evaluando precios, el periodo de garantía ofrecido y los días que tardan en entregar los equipos.',
    example: 'Se evalúa si es mejor pagar $20M con 3 años de garantía o $18M con 1 año.',
    img: 'img_proceso.png'
  },
  'ej-selecciona': {
    badge: 'Ejemplo Práctico',
    title: '5. Selección del Proveedor',
    desc: 'El comité de adquisiciones se reúne y selecciona al proveedor que ofrece las mejores condiciones combinadas de soporte y costo.',
    example: 'Se elige el proveedor idóneo con mayor respaldo y durabilidad en el tiempo.',
    img: 'img_proceso.png'
  },
  'ej-contrato': {
    badge: 'Ejemplo Práctico',
    title: '6. Firma de Contrato',
    desc: 'Se suscribe un contrato de suministro mercantil donde se detalla la forma de pago, los plazos de entrega y la cobertura técnica de la garantía.',
    example: 'El rector y el representante legal del distribuidor firman la documentación.',
    img: 'img_proceso.png'
  },
  'ej-recibe': {
    badge: 'Ejemplo Práctico',
    title: '7. Recepción y Verificación',
    desc: 'Los computadores llegan a la universidad. El personal de soporte de TI los instala y verifica que los componentes internos sean exactamente los solicitados.',
    example: 'Verificar mediante software que tengan 16GB de RAM y no menos.',
    img: 'img_proceso.png'
  },

  // Contratos
  'contrato-fijo': {
    badge: 'Tipo de Contrato',
    title: 'Contrato de Precio Fijo',
    desc: 'Se establece un precio único y cerrado que no variará bajo ninguna circunstancia, siempre y cuando no se modifique el alcance original. El riesgo lo asume principalmente el proveedor.',
    example: 'Se contrata a un desarrollador para programar una página web por $5.000.000. Si le toma 1 mes o 3 meses, el pago final sigue siendo el mismo.',
    img: 'img_contratos.png'
  },
  'contrato-reimb': {
    badge: 'Tipo de Contrato',
    title: 'Contrato de Costo Reembolsable',
    desc: 'Se le pagan al contratista los gastos reales en los que incurra para hacer el trabajo (materiales, personal) más una tarifa adicional que representa su ganancia. El riesgo lo asume el comprador.',
    example: 'Contratar una obra civil donde pagas las facturas de cemento y mano de obra que el contratista demuestre haber gastado, más un 10% fijo de honorarios.',
    img: 'img_contratos.png'
  },
  'contrato-tiempo': {
    badge: 'Tipo de Contrato',
    title: 'Contrato por Tiempo y Materiales',
    desc: 'Un formato híbrido donde se paga al proveedor una tarifa fija por hora o día trabajado, más el reembolso del costo de los insumos físicos utilizados. Muy flexible y de rápida contratación.',
    example: 'Contratar a un consultor de software cobrando $150.000 por hora trabajada durante el desarrollo del proyecto tecnológico.',
    img: 'img_contratos.png'
  },

  // Tienda Virtual
  'nec-dominio': {
    badge: 'Recurso Tienda',
    title: 'Dominio Web',
    desc: 'Es el nombre exclusivo y dirección digital con la que los clientes ingresarán a la tienda virtual en internet.',
    example: 'Comprar el nombre "www.mitiendaderopa.com" por un pago anual fijo a un proveedor registrador.',
    img: 'img_tienda.png'
  },
  'nec-hosting': {
    badge: 'Recurso Tienda',
    title: 'Servicio de Hosting',
    desc: 'El servidor en la nube donde se almacenarán las imágenes, bases de datos y archivos de la página web de venta.',
    example: 'Arrendar espacio mensual en Amazon Web Services o Hostinger con soporte ante caídas de tráfico.',
    img: 'img_tienda.png'
  },
  'nec-pasarela': {
    badge: 'Recurso Tienda',
    title: 'Pasarela de Pagos',
    desc: 'La plataforma tecnológica que procesa transacciones seguras con tarjetas de crédito, débito y transferencias bancarias.',
    example: 'Integrar servicios como PayU, MercadoPago o Stripe cobrando una pequeña comisión por cada prenda vendida.',
    img: 'img_tienda.png'
  },
  'nec-disenador': {
    badge: 'Recurso Tienda',
    title: 'Diseñador Gráfico',
    desc: 'El profesional creativo encargado de diseñar el logo, colores corporativos y apariencia visual de la tienda virtual.',
    example: 'Contratar a un diseñador freelance bajo un contrato de precio fijo para la creación del manual de marca.',
    img: 'img_tienda.png'
  },
  'nec-dev': {
    badge: 'Recurso Tienda',
    title: 'Desarrollador Web',
    desc: 'El ingeniero técnico encargado de programar las funciones internas, carrito de compras e integrar el portal web.',
    example: 'Contratar a un programador por horas bajo contrato de tiempo y materiales para codificar la interfaz de usuario.',
    img: 'img_tienda.png'
  }
};

// ─── Init ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildDotNav();
  updateUI();
  setupClickableElements();

  // Initialize Ahorcado Game
  const gameWordDisplay = document.getElementById("gameWordDisplay");
  if (gameWordDisplay) {
    initHangmanGame();
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    // If we are on the game slide (slide 8), handle letter typing
    if (currentIndex === 8 && gameActive) {
      const key = e.key.toUpperCase();
      if (key.length === 1 && ((key >= 'A' && key <= 'Z') || key === 'Ñ')) {
        guessLetter(key);
        return; // Prevent default keys (like searching or scrolling)
      }
    }

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
      e.preventDefault();
      changeSlide(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      changeSlide(-1);
    } else if (e.key === 'Home') {
      goToSlide(1);
    } else if (e.key === 'End') {
      goToSlide(TOTAL_SLIDES);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    } else if (e.key === 'Escape') {
      closeModal();
    }
  });

  // Touch/swipe support
  let touchStartX = 0;
  let touchStartY = 0;
  document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      changeSlide(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
});

// ─── Build Dot Nav ──────────────────────────────
function buildDotNav() {
  const dotNav = document.getElementById('dotNav');
  document.getElementById('totalSlides').textContent = TOTAL_SLIDES;
  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Ir a slide ${i}`);
    dot.setAttribute('title', getSlideTitle(i));
    dot.addEventListener('click', () => goToSlide(i));
    dotNav.appendChild(dot);
  }
}

function getSlideTitle(i) {
  const titles = [
    'Portada Institucional',
    'Introducción y Conceptos',
    'Importancia',
    'Proceso de Compras',
    'Ejemplo Práctico',
    'Contratos y Proveedores',
    'Ejemplo Real y Actividad',
    'Actividad: Ahorcado',
    'Conclusión'
  ];
  return titles[i - 1] || `Slide ${i}`;
}

// ─── Change Slide ───────────────────────────────
function changeSlide(direction) {
  const newIndex = currentIndex + direction;
  if (newIndex < 1 || newIndex > TOTAL_SLIDES) return;
  goToSlide(newIndex);
}

function goToSlide(targetIndex) {
  if (isAnimating || targetIndex === currentIndex) return;
  if (targetIndex < 1 || targetIndex > TOTAL_SLIDES) return;

  isAnimating = true;

  const currentSlide = document.getElementById(`slide-${currentIndex}`);
  const nextSlide = document.getElementById(`slide-${targetIndex}`);

  // Close modals if changing slides
  closeModal();

  // Remove active, add prev or next (for direction)
  currentSlide.classList.remove('active');
  if (targetIndex > currentIndex) {
    currentSlide.classList.add('prev');
  } else {
    nextSlide.style.transform = 'translateX(-60px)';
    nextSlide.style.opacity = '0';
  }

  currentIndex = targetIndex;
  updateUI();

  // Re-trigger bar animations on slide 6
  if (currentIndex === 6) triggerBarAnimations();

  setTimeout(() => {
    nextSlide.classList.add('active');
    nextSlide.style.transform = '';
    nextSlide.style.opacity = '';

    setTimeout(() => {
      currentSlide.classList.remove('prev');
      isAnimating = false;
    }, 600);
  }, 20);
}

// ─── Update UI State ────────────────────────────
function updateUI() {
  const progress = ((currentIndex - 1) / (TOTAL_SLIDES - 1)) * 100;
  document.getElementById('progressBar').style.width = `${progress}%`;
  document.getElementById('currentSlide').textContent = currentIndex;
  document.getElementById('prevBtn').disabled = currentIndex === 1;
  document.getElementById('nextBtn').disabled = currentIndex === TOTAL_SLIDES;

  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i + 1 === currentIndex);
  });
}

// ─── Fullscreen ─────────────────────────────────
function toggleFullscreen() {
  const btn = document.getElementById('fullscreenBtn');
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => { });
    btn.textContent = '⊠';
  } else {
    document.exitFullscreen().catch(() => { });
    btn.textContent = '⛶';
  }
}
document.addEventListener('fullscreenchange', () => {
  const btn = document.getElementById('fullscreenBtn');
  btn.textContent = document.fullscreenElement ? '⊠' : '⛶';
});

// ─── Setup Clickable Elements (Modal Trigger) ───
function setupClickableElements() {
  const clickables = document.querySelectorAll('.clickable');
  clickables.forEach(el => {
    const modalKey = el.getAttribute('data-modal');
    if (modalKey && modalData[modalKey]) {
      el.addEventListener('click', () => openModal(modalKey));
    }
  });
}

// ─── Open / Close Modal ─────────────────────────
function openModal(key) {
  const data = modalData[key];
  if (!data) return;

  const overlay = document.getElementById('modalOverlay');
  document.getElementById('modalBadge').textContent = data.badge;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDesc').innerHTML = data.desc;
  document.getElementById('modalExampleText').textContent = data.example;

  const imgEl = document.getElementById('modalImg');
  let imgSrc = data.img || 'img_conceptos.png';
  if (imgSrc.endsWith('.png') && imgSrc.startsWith('img_') && imgSrc !== 'img_cover.png' && imgSrc !== 'img_conceptos.png') {
    imgSrc = imgSrc.replace('.png', '.svg');
  }
  imgEl.src = imgSrc;
  imgEl.alt = data.title;

  overlay.classList.add('active');
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('active');
}

// ─── Activity Option Selection ──────────────────
const optionFeedback = {
  A: {
    text: '✅ Opción A: Buen balance entre precio ($18M) y entrega rápida (3 días), aunque la garantía es de solo 1 año.',
    color: '#60a5fa'
  },
  B: {
    text: '⭐ Opción B (Recomendada): Mayor garantía (3 años), precio equilibrado y entrega en 5 días. Excelente balance a largo plazo.',
    color: '#a78bfa'
  },
  C: {
    text: '⚠️ Opción C: La más barata ($17M) pero con garantía muy corta (6 meses) y entrega lenta (10 días). Mayor riesgo de mantenimiento.',
    color: '#fb923c'
  }
};

function selectOption(opt) {
  ['A', 'B', 'C'].forEach(o => {
    document.getElementById(`opt${o}`).classList.remove('selected');
  });

  document.getElementById(`opt${opt}`).classList.add('selected');

  const feedback = document.getElementById('activityFeedback');
  const data = optionFeedback[opt];
  feedback.style.color = data.color;
  feedback.style.borderColor = data.color + '40';
  feedback.style.background = data.color + '10';
  feedback.textContent = data.text;
}

// ─── Bar animation trigger ──────────────────────
function triggerBarAnimations() {
  const bars = document.querySelectorAll('.crit-bar');
  bars.forEach(bar => {
    bar.style.animation = 'none';
    bar.getBoundingClientRect(); // trigger reflow
    bar.style.animation = '';
    const clone = bar.cloneNode(true);
    bar.parentNode.replaceChild(clone, bar);
  });
}

// ─── Importance Image Switcher ─────────────────
function setImpImg(src, element) {
  const img = document.getElementById('impActiveImg');
  if (!img) return;

  if (element) {
    document.querySelectorAll('.importance-item').forEach(item => {
      item.classList.remove('active-card');
    });
    element.classList.add('active-card');
  }

  if (img.src.endsWith(src)) return;
  img.style.opacity = '0';
  img.style.transform = 'scale(0.92) translateY(8px)';
  setTimeout(() => {
    img.src = src;
    img.style.opacity = '1';
    img.style.transform = 'scale(1) translateY(0)';
  }, 220);
}

// ─── HANGMAN GAME FOR SLIDE 8 ───────────────────
const HANGMAN_WORDS = [
  {
    word: 'CONTRATO',
    hint: 'Acuerdo formal legal y vinculante entre el comprador y el proveedor que define derechos, obligaciones y precios.'
  },
  {
    word: 'MATERIALES',
    hint: 'Insumos físicos y recursos tangibles necesarios para llevar a cabo la construcción o ejecución de las actividades.'
  },
  {
    word: 'COMPRAS',
    hint: 'El proceso o transacción mediante la cual una organización obtiene bienes o servicios de proveedores externos.'
  },
  {
    word: 'NECESIDAD',
    hint: 'La fase inicial del proceso: analizar internamente qué recursos le faltan al proyecto y que no se pueden producir.'
  },
  {
    word: 'COTIZACIONES',
    hint: 'Solicitudes de ofertas comerciales y técnicas enviadas a proveedores potenciales para comparar alternativas.'
  },
  {
    word: 'PRECIO',
    hint: 'El valor monetario acordado para el intercambio de los bienes o el pago por la prestación de un servicio.'
  },
  {
    word: 'GARANTIA',
    hint: 'Compromiso del proveedor de responder ante fallas, fallos de fábrica o incumplimiento por un tiempo determinado.'
  },
  {
    word: 'BIENES Y SERVICIOS',
    hint: 'Los dos tipos principales de requerimientos que la gerencia adquiere mediante el proceso de contratación externa.'
  },
  {
    word: 'ORGANIZACION',
    hint: 'La entidad comercial o empresa que estructura sus departamentos para coordinar la gestión de compras.'
  },
  {
    word: 'MENOS RETRASOS',
    hint: 'El principal beneficio de planificar compras: evitar que la falta de insumos interrumpa la ejecución del cronograma.'
  }
];

let hangmanWords = [];
let currentWordIndex = 0;
let guessedLetters = new Set();
let mistakes = 0;
let streak = 0;
let gameActive = false;

const HANGMAN_PARTS_MAP = [
  ['.hangman-base', '.hangman-pole', '.hangman-beam', '.hangman-rope'], // 1
  ['.hangman-head'], // 2
  ['.hangman-body'], // 3
  ['.hangman-l-arm', '.hangman-r-arm'], // 4
  ['.hangman-l-leg'], // 5
  ['.hangman-r-leg'] // 6
];

const RISK_STATUS_TEXTS = [
  'Proyecto en Curso (Riesgo Controlado) ✅',
  '⚠️ Alerta de Cronograma (Riesgo Bajo)',
  '⚠️ Desviación de Presupuesto (Riesgo Medio)',
  '⚠️ Falla de Calidad (Riesgo Alto)',
  '⚠️ Conflicto con Contratista (Riesgo Crítico)',
  '⚠️ Problemas Legales y Multas (Peligro Inminente)',
  '🚨 PROYECTO FRACASADO (Bancarrota / Cancelado) 💀'
];

function initHangmanGame() {
  // Shuffle words copy
  hangmanWords = [...HANGMAN_WORDS].sort(() => Math.random() - 0.5);
  currentWordIndex = 0;
  streak = 0;
  const streakEl = document.getElementById('gameStreak');
  if (streakEl) streakEl.textContent = streak;
  loadWord();
}

function loadWord() {
  if (hangmanWords.length === 0) return;

  const currentWord = hangmanWords[currentWordIndex];
  guessedLetters = new Set();
  mistakes = 0;
  gameActive = true;

  // Update clue/hint text
  const hintTextEl = document.getElementById('gameHintText');
  if (hintTextEl) hintTextEl.textContent = currentWord.hint;

  // Render Word Placeholders
  const displayEl = document.getElementById('gameWordDisplay');
  if (displayEl) {
    displayEl.innerHTML = '';
    for (let char of currentWord.word) {
      const span = document.createElement('span');
      if (char === ' ') {
        span.className = 'word-space';
      } else {
        span.className = 'word-letter';
        span.dataset.char = char;
        span.textContent = ''; // Styled empty boxes that will display letter on correct guess
      }
      displayEl.appendChild(span);
    }
  }

  // Render Keyboard Keys
  const keyboardEl = document.getElementById('gameKeyboard');
  if (keyboardEl) {
    keyboardEl.innerHTML = '';
    const letters = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
    letters.forEach(char => {
      const btn = document.createElement('button');
      btn.className = 'key-btn';
      btn.textContent = char;
      btn.dataset.key = char;
      btn.onclick = () => guessLetter(char);
      keyboardEl.appendChild(btn);
    });
  }

  // Reset Hangman Drawing
  document.querySelectorAll('.hangman-part').forEach(part => {
    part.classList.remove('visible');
  });

  // Reset Risk Gauge
  updateRiskBar();

  // Hide Overlay
  const overlayEl = document.getElementById('gameOverlay');
  if (overlayEl) overlayEl.classList.remove('active');
}

function guessLetter(letter) {
  if (!gameActive || guessedLetters.has(letter)) return;

  guessedLetters.add(letter);

  // Disable button and add styles
  const btn = document.querySelector(`.key-btn[data-key="${letter}"]`);
  if (btn) btn.disabled = true;

  const currentWord = hangmanWords[currentWordIndex];

  if (currentWord.word.includes(letter)) {
    if (btn) btn.classList.add('key-correct');

    // Fill in letters
    let allGuessed = true;
    document.querySelectorAll('.word-letter').forEach(span => {
      if (span.dataset.char === letter) {
        span.textContent = letter;
        span.classList.add('correct-letter');
      }
      if (!span.classList.contains('correct-letter')) {
        allGuessed = false;
      }
    });

    if (allGuessed) {
      handleVictory();
    }
  } else {
    if (btn) btn.classList.add('key-incorrect');

    mistakes++;

    // Shake the visual
    const visual = document.querySelector('.hangman-visual');
    if (visual) {
      visual.classList.add('shake-anim');
      setTimeout(() => visual.classList.remove('shake-anim'), 500);
    }

    // Show hangman parts
    if (mistakes <= HANGMAN_PARTS_MAP.length) {
      const parts = HANGMAN_PARTS_MAP[mistakes - 1];
      parts.forEach(selector => {
        const part = document.querySelector(selector);
        if (part) part.classList.add('visible');
      });
    }

    updateRiskBar();

    if (mistakes >= 6) {
      handleGameOver();
    }
  }
}

function updateRiskBar() {
  const riskBar = document.getElementById('projectRiskBar');
  const statusText = document.getElementById('projectStatusText');

  if (riskBar) {
    const percent = Math.min((mistakes / 6) * 100, 100);
    riskBar.style.width = `${percent}%`;

    // Change bar colors
    if (mistakes === 0) {
      riskBar.style.backgroundColor = 'var(--green-400)';
    } else if (mistakes <= 2) {
      riskBar.style.backgroundColor = 'var(--yellow-400)';
    } else if (mistakes <= 4) {
      riskBar.style.backgroundColor = 'var(--orange-400)';
    } else {
      riskBar.style.backgroundColor = '#f43f5e';
    }
  }

  if (statusText) {
    statusText.textContent = RISK_STATUS_TEXTS[mistakes];
    // Color status text
    if (mistakes === 0) {
      statusText.style.color = 'var(--green-400)';
    } else if (mistakes <= 2) {
      statusText.style.color = 'var(--yellow-400)';
    } else if (mistakes <= 4) {
      statusText.style.color = 'var(--orange-400)';
    } else {
      statusText.style.color = '#f43f5e';
    }
  }
}

function handleVictory() {
  gameActive = false;
  streak++;
  const streakEl = document.getElementById('gameStreak');
  if (streakEl) streakEl.textContent = streak;

  // Setup overlay
  const icon = document.getElementById('overlayIcon');
  const title = document.getElementById('overlayTitle');
  const desc = document.getElementById('overlayDesc');
  const btn = document.getElementById('overlayBtn');

  if (icon) icon.textContent = '🏆';
  if (title) title.textContent = '¡Proyecto Exitoso!';
  if (desc) desc.innerHTML = `Has mitigado los riesgos y completado la adquisición de:<br><strong class="gradient-text" style="font-size: 1.25rem; background: var(--grad-teal); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">${hangmanWords[currentWordIndex].word}</strong>`;
  if (btn) btn.textContent = 'Siguiente Palabra';

  const overlay = document.getElementById('gameOverlay');
  if (overlay) overlay.classList.add('active');
}

function handleGameOver() {
  gameActive = false;
  streak = 0;
  const streakEl = document.getElementById('gameStreak');
  if (streakEl) streakEl.textContent = streak;

  // Reveal correct word in red
  document.querySelectorAll('.word-letter').forEach(span => {
    if (!span.classList.contains('correct-letter')) {
      span.textContent = span.dataset.char;
      span.style.color = '#f43f5e';
      span.style.borderBottomColor = '#f43f5e';
      span.classList.add('correct-letter'); // Add correct-letter style but colored red
    }
  });

  // Setup overlay
  const icon = document.getElementById('overlayIcon');
  const title = document.getElementById('overlayTitle');
  const desc = document.getElementById('overlayDesc');
  const btn = document.getElementById('overlayBtn');

  if (icon) icon.textContent = '💀';
  if (title) title.textContent = '¡Proyecto Fracasado!';
  if (desc) desc.innerHTML = `Los riesgos se salieron de control. La palabra era:<br><strong style="font-size: 1.25rem; color: var(--orange-400);">${hangmanWords[currentWordIndex].word}</strong>`;
  if (btn) btn.textContent = 'Intentar de Nuevo';

  const overlay = document.getElementById('gameOverlay');
  if (overlay) overlay.classList.add('active');
}

function skipWord() {
  if (!gameActive) return;
  streak = 0;
  const streakEl = document.getElementById('gameStreak');
  if (streakEl) streakEl.textContent = streak;
  nextWord();
}

function nextWord() {
  currentWordIndex++;
  if (currentWordIndex >= hangmanWords.length) {
    // Reshuffle and start over
    hangmanWords = [...HANGMAN_WORDS].sort(() => Math.random() - 0.5);
    currentWordIndex = 0;
  }
  loadWord();
}
