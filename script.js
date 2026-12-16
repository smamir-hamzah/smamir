
/* =====================================
   PORTFOLIO DATA
===================================== */

const skills = [
  ['Py', 'Python', 'Backend programming'],
  ['Dj', 'Django', 'Web framework'],
  ['DRF', 'Django REST Framework', 'REST API development'],
  ['JWT', 'JWT Authentication', 'Secure authentication'],
  ['PG', 'PostgreSQL', 'Relational database'],
  ['Ne', 'Neon — PostgreSQL', 'Hosted PostgreSQL'],
  ['My', 'MySQL', 'Relational database'],
  ['Sq', 'SQLite', 'Lightweight relational database'],
  ['Re', 'Render', 'Website deployment'],
  ['Dk', 'Docker', 'Basic familiarity'],
  ['Git', 'Git & GitHub', 'Version control'],
  ['HT', 'HTML & CSS', 'Frontend fundamentals'],
  ['TW', 'Tailwind CSS', 'UI styling'],
  ['Bs', 'Bootstrap', 'Responsive UI styling'],
  ['Re', 'React', 'Basic familiarity'],
];

const skillIconSlugs = {
  Python: 'python',
  Django: 'django',
  PostgreSQL: 'postgresql',
  'Neon — PostgreSQL': 'neon',
  Render: 'render',
  Docker: 'docker',
  'Git & GitHub': 'git',
  'HTML & CSS': 'html5',
  'Tailwind CSS': 'tailwindcss',
  Bootstrap: 'bootstrap',
  React: 'react',
};

const skillVectorIcons = {
  'Django REST Framework': '<svg class="skill-vector-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6-5 6 5 6M16 6l5 6-5 6M14 4l-4 16"/></svg>',
  'JWT Authentication': '<svg class="skill-vector-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V5l-8-3Z"/><rect x="8" y="10" width="8" height="6" rx="1"/><path d="M10 10V8a2 2 0 0 1 4 0v2"/></svg>',
  MySQL: '<svg class="skill-vector-icon" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  SQLite: '<svg class="skill-vector-icon" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
};


/* =====================================
   PROJECT DATA
===================================== */

const projects = [
  {
    title: 'E-commerce Application',

    description:
      'A complete e-commerce application developed for small businesses, featuring product management, shopping cart, customer accounts and order workflows.',

    tags: ['Python', 'Django', 'SQLite', 'Bootstrap'],
  },

  {
    image: 'media/BA.png',
    title: 'Sitenin — SaaS ERP',
    
    description:
      'A multi-tenant SaaS ERP backend with tenant management, employee roles, customer accounts, JWT authentication and business API workflows.',

    tags: ['Django', 'DRF', 'JWT', 'PostgreSQL'],
  },

  {
    title: 'Authentication System',

    description:
      'Backend authentication features including custom user management, OTP email verification, secure login and role-based access control.',

    tags: ['Python', 'Django', 'JWT', 'Email OTP'],
  },

  {
    title: 'REST API Development',

    description:
      'API development using Django REST Framework, including CRUD operations, serializers, permissions and database integration.',

    tags: ['DRF', 'REST API', 'Python', 'SQL'],
  },
];

const mediaItems = [
  {
    category: 'project',
    title: 'Sitenin ERP System Architecture',
    description:
      'System architecture diagram showing the React frontend, Django REST Framework backend, PostgreSQL data models, authentication flow, and main application components.',
    image: 'media/BA.png',
    tags: ['React', 'Django REST Framework', 'PostgreSQL'],
  },
  {
    category: 'project',
    title: 'Sitenin ERP Customer Journey',
    description:
      'Customer journey diagram showing the storefront flow from browsing products and adding items to the cart through checkout, payment, order confirmation, and tracking.',
    image: 'media/FA.png',
    tags: ['E-commerce', 'Customer journey', 'Sitenin ERP'],
  },
  {
    category: 'personal',
    title: 'Profile portrait',
    description: 'Portrait photo of S M Amir Hamza.',
    image: 'media/output-image%20(3).png',
    tags: [],
  },
];


/* =====================================
   SKILLS RENDERING
===================================== */

const skillsGrid = document.querySelector('#skills-grid');

if (skillsGrid) {
  skillsGrid.innerHTML = skills.map(([icon, name, detail]) => {
    const iconMarkup = skillIconSlugs[name]
      ? `<img src="https://cdn.simpleicons.org/${skillIconSlugs[name]}" alt="" loading="lazy"><span class="skill-fallback" hidden>${icon}</span>`
      : skillVectorIcons[name] || `<span class="skill-fallback">${icon}</span>`;

    return `
      <article class="skill-card reveal" data-motion="skills">
        <span class="skill-icon">${iconMarkup}</span>
        <div>
          <b>${name}</b>
          <span>${detail}</span>
        </div>
      </article>
    `;
  }).join('');

  skillsGrid.querySelectorAll('.skill-icon img').forEach(image => {
    image.addEventListener('error', () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, { once: true });
  });

  skillsGrid.querySelectorAll('.skill-card').forEach((card, index) => {
    card.style.setProperty('--reveal-delay', `${Math.min(index, 6) * 70}ms`);
  });
}


/* =====================================
   PROJECTS RENDERING
===================================== */

const projectGrid = document.querySelector('#project-grid');

if (projectGrid) {
  projectGrid.innerHTML = projects.map((project, index) => `
    <button class="project-card" type="button" data-project-index="${index}" aria-haspopup="dialog">
      ${project.image ? `
        <span class="project-image-wrap">
          <img src="${project.image}" alt="" loading="lazy">
        </span>
      ` : ''}
      <span class="project-card-content">
        <span class="project-card-title">${project.title}</span>
        <span class="project-card-description">${project.description}</span>
        <span class="project-tags">
        ${project.tags.map(tag => `
          <span>${tag}</span>
        `).join('')}
        </span>
      </span>
    </button>
  `).join('');

  projectGrid.querySelectorAll('.project-card').forEach((card, index) => {
    card.classList.add('reveal');
    card.dataset.motion = 'projects';
    card.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`);
  });

  projectGrid.querySelectorAll('.project-image-wrap img').forEach(image => {
    image.addEventListener('error', () => image.closest('.project-image-wrap')?.remove(), { once: true });
  });
}

const mediaGrid = document.querySelector('#media-grid');
const mediaFilters = document.querySelectorAll('[data-media-filter]');

if (mediaGrid) {
  mediaGrid.innerHTML = mediaItems.map((item, index) => `
    <button class="project-card media-card reveal" type="button" data-media-index="${index}" data-category="${item.category}" aria-haspopup="dialog">
      <span class="project-image-wrap">
        <img src="${item.image}" alt="" loading="lazy">
      </span>
      <span class="project-card-content">
        <span class="media-card-category">${item.category === 'project' ? 'Project media' : 'Personal media'}</span>
        <span class="project-card-title">${item.title}</span>
        <span class="media-card-open">View details <span aria-hidden="true">↗</span></span>
      </span>
    </button>
  `).join('');

  mediaGrid.querySelectorAll('.media-card').forEach((card, index) => {
    card.dataset.motion = 'media';
    card.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`);
  });

  mediaGrid.querySelectorAll('.project-image-wrap img').forEach(image => {
    image.addEventListener('error', () => image.closest('.media-card')?.remove(), { once: true });
  });
}

mediaFilters.forEach(filter => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.mediaFilter;
    mediaFilters.forEach(button => {
      const isActive = button === filter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    mediaGrid?.querySelectorAll('.media-card').forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    });
  });
});

const projectDialog = document.querySelector('#project-dialog');
const projectDialogTitle = document.querySelector('#project-dialog-title');
const projectDialogDescription = document.querySelector('#project-dialog-description');
const projectDialogImage = document.querySelector('#project-dialog-image');
const projectDialogTags = document.querySelector('#project-dialog-tags');
const projectDialogCategory = document.querySelector('#project-dialog-category');
const projectDialogClose = document.querySelector('.project-dialog-close');
let projectDialogTrigger;

function closeProjectDialog() {
  if (projectDialog.hidden) return;
  projectDialog.hidden = true;
  projectDialog.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('dialog-open');
  projectDialogTrigger?.focus();
}

function openDetailsDialog(item, trigger, categoryLabel) {
  projectDialogCategory.textContent = categoryLabel;
  projectDialogTitle.textContent = item.title;
  projectDialogDescription.textContent = item.description;
  projectDialogTags.replaceChildren(...item.tags.map(tag => {
      const chip = document.createElement('span');
      chip.textContent = tag;
      return chip;
  }));
  if (item.image) {
    projectDialogImage.src = item.image;
    projectDialogImage.alt = item.title;
    projectDialogImage.hidden = false;
  } else {
    projectDialogImage.removeAttribute('src');
    projectDialogImage.hidden = true;
  }

  projectDialogTrigger = trigger;
  projectDialog.hidden = false;
  projectDialog.setAttribute('aria-hidden', 'false');
  document.body.classList.add('dialog-open');
  projectDialogClose.focus();
}

if (projectDialog) {
  document.addEventListener('click', event => {
    const projectCard = event.target.closest('[data-project-index]');
    const mediaCard = event.target.closest('[data-media-index]');

    if (projectCard && projectGrid?.contains(projectCard)) {
      const project = projects[Number(projectCard.dataset.projectIndex)];
      if (project) openDetailsDialog(project, projectCard, 'Project');
    } else if (mediaCard && mediaGrid?.contains(mediaCard)) {
      const item = mediaItems[Number(mediaCard.dataset.mediaIndex)];
      if (item) openDetailsDialog(item, mediaCard, item.category === 'project' ? 'Project media' : 'Personal media');
    }
  });

  projectDialog.addEventListener('click', event => {
    if (event.target === projectDialog || event.target.closest('.project-dialog-close')) {
      closeProjectDialog();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeProjectDialog();
  });
}

const loadingScreen = document.querySelector('.loading-screen');

if (loadingScreen) {
  const loadingStartedAt = performance.now();
  const minimumLoadingTime = 700;
  let loadingFinished = document.readyState === 'complete';
  let loadingHidden = false;

  function hideLoadingScreen() {
    if (!loadingFinished || loadingHidden) return;
    loadingHidden = true;
    window.clearTimeout(loadFallback);
    const remainingTime = Math.max(0, minimumLoadingTime - (performance.now() - loadingStartedAt));
    window.setTimeout(() => {
      loadingScreen.classList.add('is-hidden');
      window.setTimeout(() => {
        loadingScreen.remove();
        window.dispatchEvent(new Event('portfolio:ready'));
      }, 500);
    }, remainingTime);
  }

  const loadFallback = window.setTimeout(() => {
    loadingFinished = true;
    hideLoadingScreen();
  }, 3200);

  if (!loadingFinished) {
    window.addEventListener('load', () => {
      loadingFinished = true;
      hideLoadingScreen();
    }, { once: true });
  } else {
    hideLoadingScreen();
  }
}

const textRevealElements = document.querySelectorAll('.hero h1, .section-heading h2, .contact h2');

textRevealElements.forEach(element => {
  const text = element.textContent.trim();
  const words = text.split(/\s+/);
  const fragment = document.createDocumentFragment();
  element.setAttribute('aria-label', text);

  words.forEach((word, index) => {
    if (index) fragment.append(' ');
    const wordElement = document.createElement('span');
    wordElement.className = 'text-reveal-word';
    wordElement.setAttribute('aria-hidden', 'true');
    wordElement.style.setProperty('--word-delay', `${index * 75}ms`);
    wordElement.textContent = word;
    fragment.append(wordElement);
  });

  element.replaceChildren(fragment);
});

const roleRotator = document.querySelector('.role-rotator');
const prefersReducedMotionForTyping = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (roleRotator && !prefersReducedMotionForTyping) {
  const roles = roleRotator.dataset.roles.split('|');
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  function animateRole() {
    const role = roles[roleIndex];
    roleRotator.textContent = role.slice(0, characterIndex);

    if (deleting) {
      characterIndex -= 1;
      if (characterIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        characterIndex = 0;
        window.setTimeout(animateRole, 300);
        return;
      }
      window.setTimeout(animateRole, 42);
      return;
    }

    characterIndex += 1;
    if (characterIndex > roles[roleIndex].length) {
      deleting = true;
      window.setTimeout(animateRole, 1500);
      return;
    }
    window.setTimeout(animateRole, 78);
  }

  window.setTimeout(animateRole, 1700);
}


/* =====================================
   AUTOMATIC COPYRIGHT YEAR
===================================== */

const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

document.querySelectorAll('.education-card').forEach((card, index) => {
  card.classList.add('reveal');
  card.dataset.motion = 'education';
  card.style.setProperty('--reveal-delay', `${index * 110}ms`);
});

const revealElements = document.querySelectorAll('.reveal');

revealElements.forEach(element => {
  if (element.dataset.motion) return;
  const section = element.closest('section');
  element.dataset.motion = section?.id || 'default';
});

function startRevealAnimations() {
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          entry.target.classList.toggle('visible', entry.isIntersecting);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(element => revealObserver.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add('visible'));
  }
}

if (loadingScreen && !loadingScreen.classList.contains('is-hidden')) {
  window.addEventListener('portfolio:ready', startRevealAnimations, { once: true });
} else {
  startRevealAnimations();
}
