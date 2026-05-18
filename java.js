/* ============================================================
   PORTFOLIO SMR · script.js
   ============================================================ */

// ── CUSTOM CURSOR ──────────────────────────────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursor-trail');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    trail.style.left = e.clientX + 'px';
    trail.style.top  = e.clientY + 'px';
  }, 80);
});

// ── NAVBAR SCROLL ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── MOBILE NAV TOGGLE ─────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── TERMINAL ANIMATION ────────────────────────────────────
const terminalCommands = [
  { cmd: 'whoami', outputs: [
    { text: '> Estudiante 2º SMR', cls: 'ok' },
    { text: '> Fundación Loyola · 2025-26', cls: 'info' }
  ]},
  { cmd: 'ls proyectos/', outputs: [
    { text: 'portfolio-html5    css-responsive', cls: '' },
    { text: 'wordpress-cms      github-pages', cls: '' },
    { text: 'javascript-dom     git-workflow', cls: 'ok' }
  ]},
  { cmd: 'git status', outputs: [
    { text: '✓ On branch main', cls: 'ok' },
    { text: '✓ All projects up to date', cls: 'ok' },
    { text: 'nothing to commit, working clean', cls: 'info' }
  ]}
];

let cmdIndex    = 0;
let charIndex   = 0;
let phase       = 'typing'; // typing | pausing | clearing
const typedEl   = document.getElementById('typed-text');
const outputEl  = document.getElementById('terminal-output');
let outputDelay = 0;

function typeTerminal() {
  const current = terminalCommands[cmdIndex];

  if (phase === 'typing') {
    if (charIndex < current.cmd.length) {
      typedEl.textContent += current.cmd[charIndex];
      charIndex++;
      setTimeout(typeTerminal, 80);
    } else {
      phase = 'pausing';
      // Show outputs
      current.outputs.forEach((out, i) => {
        setTimeout(() => {
          const div = document.createElement('div');
          div.className = 'out-line ' + out.cls;
          div.textContent = out.text;
          outputEl.appendChild(div);
        }, 300 + i * 200);
      });
      setTimeout(() => {
        phase = 'clearing';
        typeTerminal();
      }, 300 + current.outputs.length * 200 + 1500);
    }

  } else if (phase === 'clearing') {
    typedEl.textContent = '';
    outputEl.innerHTML  = '';
    charIndex = 0;
    phase     = 'typing';
    cmdIndex  = (cmdIndex + 1) % terminalCommands.length;
    setTimeout(typeTerminal, 500);
  }
}
setTimeout(typeTerminal, 1200);

// ── COUNTER ANIMATION ─────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  let start   = 0;
  const step  = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    el.textContent  = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

// ── SCROLL REVEAL ─────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.subject-card, .project-card, .progress-item, .about-card, .contact-link'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Counter animation
      if (entry.target.classList.contains('about-card')) {
        entry.target.querySelectorAll('.stat-num').forEach(num => {
          animateCounter(num, parseInt(num.dataset.target));
        });
      }

      // Progress bars
      if (entry.target.classList.contains('progress-item')) {
        const fill = entry.target.querySelector('.progress-fill');
        if (fill) fill.style.width = fill.dataset.width + '%';
      }

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// Also observe about-card separately for counters
document.querySelectorAll('.about-card').forEach(el => observer.observe(el));

// ── PROJECT FILTER ────────────────────────────────────────
const filterBtns  = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const matches = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hidden', !matches);
    });
  });
});

// ── SUBJECT MODAL DATA ────────────────────────────────────
const subjectData = {
  aplicaciones: {
    icon: '🌐',
    title: 'Aplicaciones Web (0228)',
    items: [
      'Programación Didáctica y Resultados de Aprendizaje',
      'Proyecto Portfolio Completo',
      'Tecnologías y Herramientas web',
      'Acceso y gestión de GitHub',
      'Curso HTML5 completo',
      'Gestores de Contenidos (CMS)',
      'GitHub Pages como CMS',
      'P1 · Instalación WordPress',
      'P2 · Creación de una web usando HTML5',
      'P3 · HTML5 Semántico Portfolio',
      'P4 · CSS3 y Responsive Design',
      'P5 · Deploy en GitHub Pages',
      'Posicionamiento CSS',
      'Pseudoclases CSS',
      'Flexbox CSS',
      'Grid CSS',
      'Teoría Control de Versiones y Colaboración',
      'P2 · Gestión Portfolio con Git y GitHub',
      'Teoría JavaScript y DOM',
      'P1 · Interactividad con JavaScript',
      'Teoría Optimización y Buenas Prácticas',
      'P2 · Optimización y Finalización Portfolio',
      'Entrega del Trabajo Final',
    ]
  },
  seguridad: {
    icon: '🔒',
    title: 'Seguridad Informática (0226)',
    items: [
      'Introducción a la ciberseguridad',
      'Amenazas y tipos de ataques',
      'Seguridad en sistemas operativos',
      'Cifrado y criptografía básica',
      'Firewalls y listas de control de acceso',
      'Redes privadas virtuales (VPN)',
      'Auditoría y análisis de vulnerabilidades',
      'Políticas de contraseñas y autenticación',
      'Copias de seguridad y recuperación',
      'Normativa legal en seguridad informática',
    ]
  },
  sistemas: {
    icon: '🖥️',
    title: 'Sistemas Operativos en Red (0227)',
    items: [
      'Administración de Windows Server',
      'Active Directory y gestión de dominios',
      'Gestión de usuarios, grupos y UO',
      'Políticas de grupo (GPO)',
      'Compartición de recursos en red',
      'Permisos NTFS y recursos compartidos',
      'Administración de Linux en red',
      'Servicios básicos en Linux (SSH, Samba)',
      'Monitorización y mantenimiento del sistema',
      'Virtualización con máquinas virtuales',
    ]
  },
  servicios: {
    icon: '📡',
    title: 'Servicios en Red',
    items: [
      'Protocolo DNS · configuración y zonas',
      'Servicio DHCP · ámbitos y reservas',
      'Servidor web Apache / IIS',
      'Servicio FTP · FileZilla Server',
      'Servidor de correo electrónico',
      'Protocolo HTTP y HTTPS',
      'Acceso remoto · RDP y SSH',
      'Proxy y NAT',
      'Monitorización de servicios',
      'Documentación técnica de servicios',
    ]
  },
  python: {
    icon: '🐍',
    title: 'Python',
    items: [
      'Fundamentos de programación en Python',
      'Variables, tipos de datos y operadores',
      'Estructuras de control (if, for, while)',
      'Funciones y módulos',
      'Manejo de ficheros y directorios',
      'Listas, tuplas y diccionarios',
      'Programación orientada a objetos (intro)',
      'Scripts de automatización',
      'Manejo de errores y excepciones',
      'Proyectos prácticos con Python',
    ]
  }
};

function showSubjectDetail(key) {
  const data = subjectData[key];
  if (!data) return;
  const html = `
    <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;">
      <span style="font-size:2.5rem">${data.icon}</span>
      <h3>${data.title}</h3>
    </div>
    <ul>
      ${data.items.map(item => `<li>${item}</li>`).join('')}
    </ul>
  `;
  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('subject-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('subject-modal').classList.remove('open');
}

document.getElementById('subject-modal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ── CONTACT FORM ──────────────────────────────────────────
function sendMessage() {
  const inputs = document.querySelectorAll('.form-input');
  let valid = true;
  inputs.forEach(inp => {
    if (!inp.value.trim()) {
      inp.style.borderColor = '#ff4444';
      valid = false;
      setTimeout(() => inp.style.borderColor = '', 2000);
    }
  });
  if (!valid) return;

  const btn = document.querySelector('.contact .btn-primary');
  btn.textContent = '✓ ¡Mensaje enviado!';
  btn.style.background = 'var(--accent)';
  inputs.forEach(inp => inp.value = '');
  setTimeout(() => {
    btn.textContent = 'Enviar mensaje';
    btn.style.background = '';
  }, 3000);
}

// ── ACTIVE NAV HIGHLIGHT ON SCROLL ────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + entry.target.id
          ? 'var(--accent)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));