/**
 * Shahd Ben Hmida Portfolio — interactive features
 * Glassmorphism, 3D Carousel, Hanging ID Card, Periodic Table & Inspector
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. TOP SCROLL PROGRESS BAR & STICKY HEADER
  // --------------------------------------------------------------------------
  const progressBar = document.getElementById('page-progress');
  const mainNav = document.getElementById('main-navigation');
  const navLinks = document.querySelectorAll('.nav-pill .nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? scrollY / maxScroll : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
      progressBar.setAttribute('aria-valuenow', Math.round(progress * 100));
    }

    if (mainNav) {
      if (scrollY > 50) {
        mainNav.classList.add('scrolled');
      } else {
        mainNav.classList.remove('scrolled');
      }
    }

    // Active Section Tracking
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 150;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (currentId && link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --------------------------------------------------------------------------
  // 2. MOBILE MENU DRAWER
  // --------------------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuToggle?.addEventListener('click', openMobileMenu);
  mobileClose?.addEventListener('click', closeMobileMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

  // --------------------------------------------------------------------------
  // 3. INTERACTIVE HANGING CREATOR ID CARD & PENDULUM SWING
  // --------------------------------------------------------------------------
  const creatorCard = document.getElementById('creator-card-toggle');
  const pendulum = document.getElementById('badge-pendulum');
  const cardWrap = document.querySelector('.creator-card-wrap');

  if (creatorCard) {
    creatorCard.addEventListener('click', (e) => {
      e.preventDefault();
      const isFlipped = creatorCard.classList.toggle('flipped');
      creatorCard.setAttribute('aria-pressed', isFlipped ? 'true' : 'false');
    });
  }

  // Physics swing with mouse movement
  if (cardWrap && pendulum) {
    cardWrap.addEventListener('mousemove', (e) => {
      const rect = cardWrap.getBoundingClientRect();
      const relativeX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const swingAngle = Math.max(-5, Math.min(5, relativeX * 4));
      pendulum.style.setProperty('--swing', `${swingAngle.toFixed(2)}deg`);
    });

    cardWrap.addEventListener('mouseleave', () => {
      pendulum.style.setProperty('--swing', '0deg');
    });
  }

  // --------------------------------------------------------------------------
  // 4. SELECTED WORK 3D GLASS CAROUSEL
  // --------------------------------------------------------------------------
  const reelsData = [
    {
      id: 'youmi',
      title: 'Youmi Beauty',
      category: 'Beauté',
      poster: './assets/images/work-samples/youmi.webp',
      logo: './assets/images/brand-logos/youmi-trimmed.webp',
      url: 'https://www.instagram.com/reel/DdVq4v5Nu0x/',
      desc: 'Contenu beauté authentique mettant en valeur la texture, la formulation et un éclat naturel au quotidien.'
    },
    {
      id: 'bath-body',
      title: 'Bath & Body Works',
      category: 'Beauté',
      poster: './assets/images/work-samples/bath-body.webp',
      logo: './assets/images/brand-logos/bath-body-trimmed.webp',
      url: 'https://www.instagram.com/reel/DXFH15ijVVV/',
      desc: 'Storytelling sensoriel et esthétique lifestyle conçus pour stimuler le trafic en boutique et les ventes en ligne.'
    },
    {
      id: 'huda',
      title: 'Huda Beauty',
      category: 'Beauté',
      poster: './assets/images/work-samples/huda.webp',
      logo: './assets/images/brand-logos/huda-trimmed.webp',
      url: 'https://www.instagram.com/reel/DTf9msNEwOt/',
      desc: 'Présentation dynamique et test de tenue transformant l’intérêt cosmétique en intention d’achat.'
    },
    {
      id: 'dyson',
      title: 'Dyson',
      category: 'Beauté',
      poster: './assets/images/work-samples/dyson.webp',
      logo: './assets/images/brand-logos/dyson-trimmed.webp',
      url: 'https://www.instagram.com/reel/DTs4h_fDXNS/',
      desc: 'Démonstration de coiffage haut de gamme mettant en avant la santé du cheveu, le flux d’air et la simplicité d’utilisation.'
    },
    {
      id: 'nike',
      title: 'Nike',
      category: 'Vidéo commerciale',
      poster: './assets/images/work-samples/nike-reel.webp',
      logo: './assets/images/brand-logos/nike-trimmed.webp',
      url: 'https://www.instagram.com/reel/DXXDVuTDGtE/',
      desc: 'Récit sportif inspirant axé sur la discipline, l’élan et la performance.'
    },
    {
      id: 'almarai',
      title: 'Almarai',
      category: 'Vidéo commerciale',
      poster: './assets/images/work-samples/almarai-reel.webp',
      logo: './assets/images/brand-logos/almarai-trimmed.webp',
      url: 'https://www.instagram.com/reel/DXcV0TTjbs0/',
      desc: 'Création lifestyle du quotidien mettant en avant la fraîcheur, la convivialité familiale et la qualité.'
    },
    {
      id: 'attraction',
      title: 'Attraction',
      category: 'Projet & Design',
      poster: './assets/images/work-samples/attraction-reel.webp',
      logo: './assets/images/identity/portfolio-mark.webp',
      url: 'https://www.linkedin.com/in/shahd-ben-hmida-20b293307/',
      desc: 'Design d\'interfaces engageantes, ergonomie visuelle et optimisation des interactions utilisateur.'
    },
    {
      id: 'consistency',
      title: 'Consistency',
      category: 'Développement Web',
      poster: './assets/images/work-samples/consistency-reel.webp',
      logo: './assets/images/identity/portfolio-mark.webp',
      url: 'https://www.linkedin.com/in/shahd-ben-hmida-20b293307/',
      desc: 'Rigueur de développement, conventions de code propres et architecture modulaire pérenne.'
    }
  ];

  const carouselReels = document.querySelectorAll('.glass-reel');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  const dotButtons = dotsContainer ? dotsContainer.querySelectorAll('button') : [];
  const statusLabel = document.getElementById('carousel-status');
  const carouselEl = document.getElementById('glass-carousel');

  let currentCarouselIndex = 0;
  const totalReels = carouselReels.length;

  function updateCarousel(index) {
    currentCarouselIndex = (index + totalReels) % totalReels;

    carouselReels.forEach((reel, i) => {
      let offset = i - currentCarouselIndex;

      // Circular wrap offsets so stage always looks balanced
      if (offset > totalReels / 2) {
        offset -= totalReels;
      } else if (offset < -totalReels / 2) {
        offset += totalReels;
      }

      reel.style.setProperty('--offset', offset);
      reel.setAttribute('data-offset', offset);

      if (offset === 0) {
        reel.classList.add('current');
        reel.classList.remove('offstage');
        reel.setAttribute('aria-hidden', 'false');
      } else {
        reel.classList.remove('current');
        if (Math.abs(offset) > 2) {
          reel.classList.add('offstage');
          reel.setAttribute('aria-hidden', 'true');
        } else {
          reel.classList.remove('offstage');
          reel.setAttribute('aria-hidden', 'false');
        }
      }
    });

    // Update Dots
    dotButtons.forEach((dot, i) => {
      dot.setAttribute('aria-pressed', i === currentCarouselIndex ? 'true' : 'false');
    });

    // Update Status
    if (statusLabel && reelsData[currentCarouselIndex]) {
      statusLabel.textContent = reelsData[currentCarouselIndex].title;
    }
  }

  prevBtn?.addEventListener('click', () => updateCarousel(currentCarouselIndex - 1));
  nextBtn?.addEventListener('click', () => updateCarousel(currentCarouselIndex + 1));

  dotButtons.forEach((dot, idx) => {
    dot.addEventListener('click', () => updateCarousel(idx));
  });

  // Touch Swipe for Mobile
  let touchStartX = 0;
  let touchEndX = 0;

  carouselEl?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  carouselEl?.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        updateCarousel(currentCarouselIndex + 1);
      } else {
        updateCarousel(currentCarouselIndex - 1);
      }
    }
  }, { passive: true });

  // Keyboard Navigation when Carousel is focused
  carouselEl?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      updateCarousel(currentCarouselIndex - 1);
    } else if (e.key === 'ArrowRight') {
      updateCarousel(currentCarouselIndex + 1);
    }
  });

  // Initial Carousel Render
  updateCarousel(0);

  // --------------------------------------------------------------------------
  // 5. REEL PREVIEW MODAL DIALOG
  // --------------------------------------------------------------------------
  const reelDialog = document.getElementById('reel-dialog');
  const dialogCloseBtn = document.getElementById('dialog-close-btn');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogCategory = document.getElementById('dialog-category');
  const dialogPoster = document.getElementById('dialog-poster');
  const dialogDesc = document.getElementById('dialog-desc');
  const dialogWatchBtn = document.getElementById('dialog-watch-btn');
  const dialogLink = document.getElementById('dialog-link');

  function openReelModal(reelIdx) {
    const data = reelsData[reelIdx];
    if (!data || !reelDialog) return;

    if (dialogTitle) dialogTitle.textContent = data.title;
    if (dialogCategory) dialogCategory.textContent = data.category;
    if (dialogPoster) {
      dialogPoster.src = data.poster;
      dialogPoster.alt = `Aperçu de ${data.title}`;
    }
    if (dialogDesc) dialogDesc.textContent = data.desc;
    if (dialogWatchBtn) dialogWatchBtn.href = data.url;
    if (dialogLink) dialogLink.href = data.url;

    reelDialog.showModal();
  }

  // Hook all Play Buttons
  document.querySelectorAll('.reel-play').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const reelId = parseInt(btn.getAttribute('data-reel-id'), 10);
      openReelModal(reelId);
    });
  });

  dialogCloseBtn?.addEventListener('click', () => reelDialog?.close());

  // Close when clicking outside dialog (on backdrop)
  reelDialog?.addEventListener('click', (e) => {
    const rect = reelDialog.getBoundingClientRect();
    const isInDialog = (
      rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX && e.clientX <= rect.left + rect.width
    );
    if (!isInDialog) {
      reelDialog.close();
    }
  });

  // --------------------------------------------------------------------------
  // 6. TABLEAU PÉRIODIQUE DES COMPÉTENCES INFORMATIQUES & INSPECTEUR EN DIRECT
  // --------------------------------------------------------------------------
  const skillsData = [
    // --- FRONTEND (Uniquement Tailwind CSS, React.js, Next.js & Angular) ---
    {
      id: 'react',
      symbol: 'Re',
      name: 'React.js',
      categories: ['Frontend'],
      badge: 'FRAMEWORK FRONTEND & SPA',
      description: 'Architecture par composants modulaires et réutilisables, hooks modernes (useState, useEffect, custom hooks), Virtual DOM et applications web réactives haute performance.'
    },
    {
      id: 'next',
      symbol: 'Nx',
      name: 'Next.js',
      categories: ['Frontend'],
      badge: 'FRAMEWORK REACT FULLSTACK',
      description: 'Développement d’applications haute performance avec Server-Side Rendering (SSR), Static Site Generation (SSG), App Router moderne et optimisation automatique des ressources.'
    },
    {
      id: 'angular',
      symbol: 'Ng',
      name: 'Angular',
      categories: ['Frontend'],
      badge: 'FRAMEWORK FRONTEND & TS',
      description: 'Framework robuste d’entreprise basé sur TypeScript, injection de dépendances (IoC), architecture par modules et composants, directives et programmation réactive RxJS.'
    },
    {
      id: 'tailwind',
      symbol: 'Tw',
      name: 'Tailwind CSS',
      categories: ['Frontend'],
      badge: 'CSS UTILITAIRE & UI',
      description: 'Framework CSS orienté utilitaires modernes, design system réactif mobile-first, personnalisation du thème et mise en page sophistiquée sans surcharge de code.'
    },

    // --- BACKEND (Node.js, Python, Laravel, PHP & Django) ---
    {
      id: 'node',
      symbol: 'No',
      name: 'Node.js',
      categories: ['Backend'],
      badge: 'ENVIRONNEMENT BACKEND',
      description: 'Environnement d’exécution JavaScript serveur asynchrone et non-bloquant, conception d’APIs RESTful avec Express, middlewares et authentification JWT.'
    },
    {
      id: 'python',
      symbol: 'Py',
      name: 'Python',
      categories: ['Backend', 'Langages'],
      badge: 'LANGAGE & BACKEND',
      description: 'Développement backend polyvalent, programmation orientée objet, scripting automatisé, manipulation de données et algorithmique avancée.'
    },
    {
      id: 'laravel',
      symbol: 'Lv',
      name: 'Laravel',
      categories: ['Backend'],
      badge: 'FRAMEWORK PHP BACKEND',
      description: 'Framework PHP moderne en architecture MVC, ORM Eloquent intuitif, migrations de bases de données, routage sécurisé et écosystème robuste d’APIs.'
    },
    {
      id: 'php',
      symbol: 'Ph',
      name: 'PHP',
      categories: ['Backend', 'Langages'],
      badge: 'LANGAGE BACKEND & SERVEUR',
      description: 'Développement web côté serveur, architecture MVC, traitement des requêtes HTTP, gestion des sessions sécurisées et intégration directe aux bases relationnelles.'
    },
    {
      id: 'django',
      symbol: 'Dj',
      name: 'Django',
      categories: ['Backend'],
      badge: 'FRAMEWORK PYTHON BACKEND',
      description: 'Framework backend de haut niveau en Python ("batteries included"), ORM puissant, espace d’administration complet, sécurité native et architecture MVT.'
    },

    // --- BASES DE DONNÉES (MongoDB, NoSQL, SQL & GraphQL) ---
    {
      id: 'mongo',
      symbol: 'Mo',
      name: 'MongoDB',
      categories: ['Bases de données'],
      badge: 'BASE DE DONNÉES NOSQL',
      description: 'Base de données NoSQL orientée documents JSON/BSON, flexibilité des schémas de données, pipelines d’agrégation performants et haute scalabilité horizontale.'
    },
    {
      id: 'nosql',
      symbol: 'Ns',
      name: 'NoSQL',
      categories: ['Bases de données'],
      badge: 'PARADIGME NOSQL',
      description: 'Architectures de bases de données non relationnelles (clé-valeur, colonnes, documents), haute vélocité de lecture/écriture et résilience distribuée.'
    },
    {
      id: 'sql',
      symbol: 'Sq',
      name: 'SQL',
      categories: ['Bases de données', 'Langages'],
      badge: 'SGBD RELATIONNEL & SQL',
      description: 'Conception de schémas relationnels (MCD/MLD), requêtes avancées (jointures, sous-requêtes, agrégations), intégrité référentielle, indexation et transactions ACID.'
    },
    {
      id: 'graphql',
      symbol: 'Gq',
      name: 'GraphQL',
      categories: ['Bases de données', 'Backend'],
      badge: 'LANGAGE DE REQUÊTE & API',
      description: 'Langage de requête déclaratif pour APIs, requêtage précis sans sur-récupération (over-fetching), schéma typé fort et mutations en temps réel.'
    },

    // --- LANGAGES FONDAMENTAUX ---
    {
      id: 'js',
      symbol: 'Js',
      name: 'JavaScript & TypeScript',
      categories: ['Langages'],
      badge: 'LANGAGES FONDAMENTAUX',
      description: 'Programmation moderne ES6+, typage statique TypeScript, programmation asynchrone (Promises, async/await), manipulation du DOM et logique applicative.'
    }
  ];

  const skillGrid = document.getElementById('skill-grid');
  const inspectorTag = document.getElementById('inspector-tag');
  const inspectorSymbol = document.getElementById('inspector-symbol-text');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorDesc = document.getElementById('inspector-desc');
  const filterBtns = document.querySelectorAll('.skill-filter .filter-btn');

  function renderSkills() {
    if (!skillGrid) return;
    skillGrid.innerHTML = '';

    skillsData.forEach((skill, index) => {
      const tile = document.createElement('button');
      tile.className = `skill-tile ${index === 0 ? 'chosen' : ''}`;
      tile.setAttribute('data-categories', JSON.stringify(skill.categories));
      tile.setAttribute('data-id', skill.id);
      tile.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');

      tile.innerHTML = `
        <span class="mono tile-index"><span>&rarr;</span></span>
        <strong>${skill.symbol}</strong>
        <span class="tile-name">${skill.name}</span>
        <span class="mono tile-family">${skill.badge || skill.categories[0]}</span>
      `;

      tile.addEventListener('mouseenter', () => updateInspector(skill, tile));
      tile.addEventListener('click', () => updateInspector(skill, tile));

      skillGrid.appendChild(tile);
    });
  }

  function updateInspector(skill, activeTile) {
    if (inspectorSymbol) inspectorSymbol.textContent = skill.symbol;
    if (inspectorTitle) inspectorTitle.textContent = skill.name;
    if (inspectorDesc) inspectorDesc.textContent = skill.description;
    if (inspectorTag) inspectorTag.textContent = (skill.categories || []).join(' · ').toUpperCase();

    document.querySelectorAll('.skill-tile').forEach(t => {
      t.classList.remove('chosen');
      t.setAttribute('aria-pressed', 'false');
    });

    if (activeTile) {
      activeTile.classList.add('chosen');
      activeTile.setAttribute('aria-pressed', 'true');
    }
  }

  // Active Sorting & Filtering (Tous | Langages | Frontend | Backend)
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('selected');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('selected');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.getAttribute('data-filter');
      const tiles = document.querySelectorAll('.skill-tile');

      let firstMatch = null;
      let firstTile = null;

      tiles.forEach((tile) => {
        const cats = JSON.parse(tile.getAttribute('data-categories') || '[]');
        const isMatch = (filter === 'All' || cats.includes(filter));
        if (isMatch) {
          tile.style.display = 'flex';
          tile.classList.remove('dim');
          if (!firstMatch) {
            const skillId = tile.getAttribute('data-id');
            firstMatch = skillsData.find(s => s.id === skillId);
            firstTile = tile;
          }
        } else {
          tile.style.display = 'none';
          tile.classList.add('dim');
        }
      });

      if (firstMatch && firstTile) {
        updateInspector(firstMatch, firstTile);
      }
    });
  });

  renderSkills();

  // --------------------------------------------------------------------------
  // 7. COPY EMAIL TO CLIPBOARD WITH ANIMATED TOAST
  // --------------------------------------------------------------------------
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast-notify');

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  copyBtn?.addEventListener('click', async () => {
    const email = 'shahdbenhmida85@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copié dans le presse-papiers ! (shahdbenhmida85@gmail.com)');
    } catch {
      showToast('shahdbenhmida85@gmail.com');
    }
  });

  // --------------------------------------------------------------------------
  // 8. EmailJS contact form
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  let emailJsInitialized = false;

  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const requiredFields = [...contactForm.querySelectorAll('[required]')];
    requiredFields.forEach(field => field.setCustomValidity(''));

    const blankField = requiredFields.find(field => !field.value.trim());
    if (blankField) {
      blankField.setCustomValidity('Veuillez remplir ce champ.');
      contactForm.reportValidity();
      blankField.setCustomValidity('');
      return;
    }

    if (!contactForm.reportValidity()) return;

    const config = window.EMAILJS_CONFIG;
    if (!window.emailjs) {
      if (formStatus) {
        formStatus.className = 'form-status mono is-error';
        formStatus.textContent = "Le service d'envoi est indisponible. Vérifiez votre connexion puis réessayez.";
      }
      return;
    }

    if (!config?.serviceId || !config?.templateId || !config?.publicKey) {
      if (formStatus) {
        formStatus.className = 'form-status mono is-error';
        formStatus.textContent = "Le formulaire n'est pas encore relié à EmailJS.";
      }
      return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton?.firstChild?.textContent || 'Envoyer le message ';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.firstChild.textContent = 'Envoi en cours… ';
    }
    if (formStatus) {
      formStatus.className = 'form-status mono';
      formStatus.textContent = 'Envoi de votre message…';
    }

    try {
      if (!emailJsInitialized) {
        window.emailjs.init({
          publicKey: config.publicKey,
          limitRate: { id: 'portfolio-contact-form', throttle: 10000 }
        });
        emailJsInitialized = true;
      }

      await window.emailjs.sendForm(config.serviceId, config.templateId, contactForm);
      contactForm.reset();
      if (formStatus) {
        formStatus.className = 'form-status mono is-success';
        formStatus.textContent = 'Votre message a été envoyé avec succès !';
      }
    } catch (error) {
      console.error('EmailJS contact form error:', error);
      if (formStatus) {
        formStatus.className = 'form-status mono is-error';
        formStatus.textContent = "Une erreur est survenue lors de l'envoi. Vérifiez votre connexion puis réessayez.";
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.firstChild.textContent = originalButtonText;
      }
    }
  });

  // --------------------------------------------------------------------------
  // 9. BACK TO TOP BUTTON
  // --------------------------------------------------------------------------
  const backTopBtn = document.getElementById('back-top-btn');
  backTopBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Diploma thumbnails open a responsive full-size preview.
  const diplomaDialog = document.getElementById('diploma-dialog');
  const diplomaDialogImage = document.getElementById('diploma-dialog-image');
  const diplomaDialogTitle = document.getElementById('diploma-dialog-title');
  const diplomaDialogClose = document.getElementById('diploma-dialog-close');

  document.querySelectorAll('.diploma-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      if (!diplomaDialog || !diplomaDialogImage) return;
      diplomaDialogImage.src = trigger.dataset.diplomaSrc;
      diplomaDialogImage.alt = trigger.dataset.diplomaAlt || 'Diplôme';
      if (diplomaDialogTitle) diplomaDialogTitle.textContent = trigger.dataset.diplomaTitle || 'Diplôme';
      diplomaDialog.showModal();
    });
  });

  diplomaDialogClose?.addEventListener('click', () => diplomaDialog?.close());
  diplomaDialog?.addEventListener('click', event => {
    if (event.target === diplomaDialog) diplomaDialog.close();
  });

  // --------------------------------------------------------------------------
  // 10. Quiz de culture générale
  // --------------------------------------------------------------------------
  const quizQuestions = [
    {
      id: 'q1',
      question: "Quelle est la capitale du Japon ?",
      options: [
        { label: "Tokyo", value: "a" },
        { label: "Kyoto", value: "b" },
        { label: "Osaka", value: "c" },
        { label: "Nara", value: "d" }
      ],
      correct: "a",
      explanation: "Tokyo est la capitale du Japon et son principal centre politique et économique."
    },
    {
      id: 'q2',
      question: "Quel est le plus grand océan du monde ?",
      options: [
        { label: "L'océan Atlantique", value: "a" },
        { label: "L'océan Indien", value: "b" },
        { label: "L'océan Pacifique", value: "c" },
        { label: "L'océan Arctique", value: "d" }
      ],
      correct: "c",
      explanation: "L'océan Pacifique est le plus vaste des cinq océans."
    },
    {
      id: 'q3',
      question: "Combien de continents compte-t-on généralement dans le modèle enseigné à l'école ?",
      options: [
        { label: "Sept", value: "a" },
        { label: "Cinq", value: "b" },
        { label: "Neuf", value: "c" },
        { label: "Quatre", value: "d" }
      ],
      correct: "a",
      explanation: "Le modèle le plus courant distingue sept continents : Afrique, Antarctique, Asie, Europe, Amérique du Nord, Amérique du Sud et Océanie."
    },
    {
      id: 'q4',
      question: "Quelle planète est surnommée la planète rouge ?",
      options: [
        { label: "Vénus", value: "a" },
        { label: "Jupiter", value: "b" },
        { label: "Mars", value: "c" },
        { label: "Mercure", value: "d" }
      ],
      correct: "c",
      explanation: "Mars paraît rougeâtre à cause des minéraux riches en oxyde de fer présents à sa surface."
    },
    {
      id: 'q5',
      question: "Dans quel pays se trouve la tour Eiffel ?",
      options: [
        { label: "L'Italie", value: "a" },
        { label: "La Belgique", value: "b" },
        { label: "La France", value: "c" },
        { label: "L'Espagne", value: "d" }
      ],
      correct: "c",
      explanation: "La tour Eiffel se trouve à Paris, en France."
    },
    {
      id: 'q6',
      question: "Qui a écrit le livre Le Petit Prince ?",
      options: [
        { label: "Jules Verne", value: "a" },
        { label: "Antoine de Saint-Exupéry", value: "b" },
        { label: "Victor Hugo", value: "c" },
        { label: "Albert Camus", value: "d" }
      ],
      correct: "b",
      explanation: "Antoine de Saint-Exupéry a écrit et illustré Le Petit Prince, publié en 1943."
    },
    {
      id: 'q7',
      question: "Quelle monnaie est utilisée au Japon ?",
      options: [
        { label: "Le won", value: "a" },
        { label: "Le yuan", value: "b" },
        { label: "Le baht", value: "c" },
        { label: "Le yen", value: "d" }
      ],
      correct: "d",
      explanation: "La monnaie officielle du Japon est le yen, dont le symbole est ¥."
    },
    {
      id: 'q8',
      question: "À quelle température l'eau bout-elle au niveau de la mer ?",
      options: [
        { label: "100 °C", value: "a" },
        { label: "90 °C", value: "b" },
        { label: "80 °C", value: "c" },
        { label: "120 °C", value: "d" }
      ],
      correct: "a",
      explanation: "À la pression atmosphérique normale, l'eau bout à 100 °C."
    },
    {
      id: 'q9',
      question: "Quel est le plus grand animal vivant sur Terre ?",
      options: [
        { label: "La baleine bleue", value: "a" },
        { label: "L'éléphant d'Afrique", value: "b" },
        { label: "Le requin blanc", value: "c" },
        { label: "La girafe", value: "d" }
      ],
      correct: "a",
      explanation: "La baleine bleue est le plus grand animal connu, avec une longueur pouvant dépasser 30 mètres."
    },
    {
      id: 'q10',
      question: "En quelle année les premiers astronautes ont-ils marché sur la Lune ?",
      options: [
        { label: "1959", value: "a" },
        { label: "1975", value: "b" },
        { label: "1981", value: "c" },
        { label: "1969", value: "d" }
      ],
      correct: "d",
      explanation: "Neil Armstrong et Buzz Aldrin ont marché sur la Lune en juillet 1969 lors de la mission Apollo 11."
    }
  ];

  const quizContainer = document.getElementById('quiz-grid');
  const quizForm = document.getElementById('quiz-form');
  const quizResultBox = document.getElementById('quiz-result');
  const quizResetBtn = document.getElementById('quiz-reset-btn');
  const quizValidationStatus = document.getElementById('quiz-validation-status');

  function renderQuizQuestions() {
    if (!quizContainer) return;
    quizContainer.innerHTML = '';

    quizQuestions.forEach((q, qIndex) => {
      const qCard = document.createElement('fieldset');
      qCard.className = 'question-card';
      qCard.id = `card-${q.id}`;

      const numStr = (qIndex + 1).toString().padStart(2, '0');
      let optionsHtml = '';

      q.options.forEach(opt => {
        optionsHtml += `
          <label class="quiz-option">
            <input type="radio" name="${q.id}" value="${opt.value}" required />
            <span>${opt.label}</span>
          </label>
        `;
      });

      qCard.innerHTML = `
        <legend class="question-legend">
          <span class="q-num">${numStr} / 10</span>
          <span>${q.question}</span>
        </legend>
        <div class="quiz-options">
          ${optionsHtml}
        </div>
      `;

      // Visual feedback when answered
      qCard.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', () => {
          qCard.classList.add('answered');
          qCard.classList.remove('needs-answer');
          if (quizValidationStatus && quizQuestions.every(question => quizForm.querySelector(`input[name="${question.id}"]:checked`))) {
            quizValidationStatus.hidden = true;
            quizValidationStatus.textContent = '';
          }
        });
      });

      quizContainer.appendChild(qCard);
    });
  }

  renderQuizQuestions();

  quizForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!quizResultBox) return;

    const unansweredQuestions = quizQuestions.filter(question =>
      !quizForm.querySelector(`input[name="${question.id}"]:checked`)
    );
    if (unansweredQuestions.length) {
      quizQuestions.forEach(question => {
        document.getElementById(`card-${question.id}`)?.classList.toggle(
          'needs-answer',
          unansweredQuestions.some(unanswered => unanswered.id === question.id)
        );
      });
      if (quizValidationStatus) {
        quizValidationStatus.textContent = 'Veuillez répondre à toutes les questions avant de valider.';
        quizValidationStatus.hidden = false;
      }
      quizResultBox.setAttribute('hidden', '');
      return;
    }

    if (quizValidationStatus) {
      quizValidationStatus.hidden = true;
      quizValidationStatus.textContent = '';
    }

    let score = 0;
    const correctionsHtml = [];

    quizQuestions.forEach((q, idx) => {
      const selected = document.querySelector(`input[name="${q.id}"]:checked`);
      const userVal = selected ? selected.value : null;
      const isCorrect = (userVal === q.correct);

      if (isCorrect) score++;

      const correctOptObj = q.options.find(o => o.value === q.correct);
      const userOptObj = q.options.find(o => o.value === userVal);

      correctionsHtml.push(`
        <div class="correction-item ${isCorrect ? 'correct' : 'incorrect'}">
          <div class="correction-top">
            <span>Question ${(idx + 1).toString().padStart(2, '0')} : ${isCorrect ? '&#10003; Correct' : '&#10007; Incorrect'}</span>
            <span class="mono">${isCorrect ? '+1 point' : '0 point'}</span>
          </div>
          <p><strong>Question :</strong> ${q.question}</p>
          <p class="correction-answer">
            Votre réponse : <em>${userOptObj ? userOptObj.label : 'Aucune réponse'}</em> &bull; 
            Bonne réponse : <strong>${correctOptObj ? correctOptOptLabel(correctOptObj.label) : ''}</strong>
          </p>
          <p class="correction-explanation">${q.explanation}</p>
        </div>
      `);
    });

    function correctOptOptLabel(lbl) {
      return lbl.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    const answerLabel = score === 1 ? 'bonne réponse' : 'bonnes réponses';
    const verdict = score >= 8
      ? `Bravo ! Vous avez ${score} ${answerLabel} sur 10.`
      : score >= 5
        ? `Bon travail ! Vous avez ${score} ${answerLabel} sur 10.`
        : `Vous avez ${score} ${answerLabel} sur 10. Regardez les corrections ci-dessous.`;

    quizResultBox.innerHTML = `
      <div class="result-score-banner">
        <div class="score-display">
          <span class="score-num">${score}</span>
          <span class="score-total">/ 10</span>
        </div>
        <div>
          <h4 class="score-verdict">${verdict}</h4>
          <p class="mono score-caption">
            SCORE DU QUIZ
          </p>
        </div>
      </div>
      <div>
        <h4 class="corrections-heading">Correction de vos réponses</h4>
        <div class="corrections-list">
          ${correctionsHtml.join('')}
        </div>
      </div>
    `;

    quizResultBox.removeAttribute('hidden');
    quizResultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  quizResetBtn?.addEventListener('click', () => {
    quizForm?.reset();
    document.querySelectorAll('.question-card').forEach(card => card.classList.remove('answered'));
    document.querySelectorAll('.question-card').forEach(card => card.classList.remove('needs-answer'));
    if (quizValidationStatus) {
      quizValidationStatus.hidden = true;
      quizValidationStatus.textContent = '';
    }
    if (quizResultBox) {
      quizResultBox.setAttribute('hidden', '');
      quizResultBox.innerHTML = '';
    }
  });

  // --------------------------------------------------------------------------
  // 11. PROJECTS COVERFLOW DECK & DETAIL MODAL
  // --------------------------------------------------------------------------
  const projectsData = [
    {
      title: 'Site E-Commerce',
      letter: 'E',
      theme: 'taupe',
      category: 'FRONTEND & E-COMMERCE',
      context: 'Projet Web · React.js',
      desc: 'Boutique en ligne développée avec React.js permettant de parcourir les produits, gérer le panier et offrir une interface responsive et fluide.',
      tags: ['React.js', 'JavaScript', 'E-Commerce', 'CSS3'],
      url: 'https://github.com/shhahdddddd?tab=repositories'
    },
    {
      title: 'Vitesse de Vente ML',
      letter: 'S',
      theme: 'periwinkle',
      category: 'MACHINE LEARNING & IA',
      context: 'Projet Machine Learning · Analyse Prédictive',
      desc: "Modèle de Machine Learning conçu pour détecter la vitesse de vente d'un produit afin d'analyser la demande et optimiser la gestion du stock.",
      tags: ['Machine Learning', 'Python', 'Analyse de données', 'Prédiction'],
      url: 'https://github.com/shhahdddddd?tab=repositories'
    },
    {
      title: 'Réservation de Films',
      letter: 'M',
      theme: 'terracotta',
      category: 'BACKEND & APPLICATION WEB',
      context: 'Projet Web · Système de Réservation PHP',
      desc: 'Application web de réservation de billets de cinéma développée en PHP pour consulter les films, les séances et gérer les réservations des utilisateurs.',
      tags: ['PHP', 'Réservation', 'HTML5', 'CSS3'],
      url: 'https://github.com/shhahdddddd?tab=repositories'
    },
    {
      title: 'Portfolio Personnel',
      letter: 'P',
      theme: 'sage',
      category: 'DÉVELOPPEMENT WEB',
      context: 'Projet Personnel · Web Responsive W3C',
      desc: 'Site personnel responsive conforme aux normes du W3C, intégrant un design glassmorphique, un inspecteur de compétences, un formulaire EmailJS et un quiz interactif en JavaScript.',
      tags: ['HTML5', 'CSS3', 'JavaScript ES6', 'Mobile-First'],
      url: 'https://github.com/shhahdddddd?tab=repositories'
    }
  ];

  const projectsCarousel = document.getElementById('projects-carousel');
  const projectSlides = projectsCarousel ? projectsCarousel.querySelectorAll('.project-slide') : [];
  const projectsPrevBtn = document.getElementById('projects-prev');
  const projectsNextBtn = document.getElementById('projects-next');
  const projectsDotsContainer = document.getElementById('projects-dots');
  const projectsDots = projectsDotsContainer ? projectsDotsContainer.querySelectorAll('button') : [];
  const projectsStatus = document.getElementById('projects-status');

  const projectDialog = document.getElementById('project-detail-dialog');
  const projectDialogArt = document.getElementById('project-dialog-art');
  const projectDialogMonogram = document.getElementById('project-dialog-monogram');
  const projectDialogCat = document.getElementById('project-dialog-cat');
  const projectDialogTitle = document.getElementById('project-dialog-title');
  const projectDialogDesc = document.getElementById('project-dialog-desc');
  const projectDialogContext = document.getElementById('project-dialog-context');
  const projectDialogTags = document.getElementById('project-dialog-tags');
  const projectDialogRepo = document.getElementById('project-dialog-repo');
  const projectDialogClose = document.getElementById('project-dialog-close');

  if (projectsCarousel && projectSlides.length) {
    let activeProjectIdx = 1; // Start on Sales Velocity Detection ("S")
    const totalProjects = projectSlides.length;

    function updateProjectsDeck(index) {
      activeProjectIdx = (index + totalProjects) % totalProjects;

      projectSlides.forEach((slide, i) => {
        let offset = i - activeProjectIdx;
        if (offset > totalProjects / 2) offset -= totalProjects;
        if (offset < -totalProjects / 2) offset += totalProjects;

        slide.style.setProperty('--offset', offset);
        slide.setAttribute('data-offset', offset);

        const maxVisible = totalProjects >= 5 ? 2 : 1;
        const isCurrent = offset === 0;
        const isVisible = Math.abs(offset) <= maxVisible;

        slide.classList.toggle('is-current', isCurrent);
        slide.classList.toggle('is-offstage', !isVisible);
        slide.setAttribute('aria-hidden', isVisible ? 'false' : 'true');

        const pillBtn = slide.querySelector('.project-pill-btn');
        if (pillBtn) {
          pillBtn.setAttribute('tabindex', isCurrent ? '0' : '-1');
        }
      });

      projectsDots.forEach((dot, i) => {
        dot.setAttribute('aria-pressed', i === activeProjectIdx ? 'true' : 'false');
      });

      if (projectsStatus && projectsData[activeProjectIdx]) {
        const displayIdx = String(activeProjectIdx + 1).padStart(2, '0');
        const displayTotal = String(totalProjects).padStart(2, '0');
        projectsStatus.textContent = `${displayIdx} / ${displayTotal} · ${projectsData[activeProjectIdx].title}`;
      }
    }

    function openProjectModal(projectIdx) {
      const data = projectsData[projectIdx];
      if (!data || !projectDialog) return;

      if (projectDialogArt) projectDialogArt.setAttribute('data-theme', data.theme);
      if (projectDialogMonogram) projectDialogMonogram.textContent = data.letter;
      if (projectDialogCat) projectDialogCat.textContent = data.category;
      if (projectDialogTitle) projectDialogTitle.textContent = data.title;
      if (projectDialogDesc) projectDialogDesc.textContent = data.desc;
      if (projectDialogContext) projectDialogContext.textContent = data.context;
      if (projectDialogRepo) projectDialogRepo.href = data.url;
      if (projectDialogTags) {
        projectDialogTags.innerHTML = '';
        data.tags.forEach(tag => {
          const span = document.createElement('span');
          span.textContent = tag;
          projectDialogTags.appendChild(span);
        });
      }

      projectDialog.showModal();
    }

    projectSlides.forEach((slide, idx) => {
      slide.addEventListener('click', (e) => {
        if (idx !== activeProjectIdx) {
          e.preventDefault();
          updateProjectsDeck(idx);
        }
      });
    });

    projectsCarousel.querySelectorAll('.project-pill-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-project-id'), 10);
        if (idx !== activeProjectIdx) {
          updateProjectsDeck(idx);
          return;
        }
        openProjectModal(idx);
      });
    });

    projectsPrevBtn?.addEventListener('click', () => updateProjectsDeck(activeProjectIdx - 1));
    projectsNextBtn?.addEventListener('click', () => updateProjectsDeck(activeProjectIdx + 1));

    projectsDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => updateProjectsDeck(idx));
    });

    projectsCarousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        updateProjectsDeck(activeProjectIdx - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        updateProjectsDeck(activeProjectIdx + 1);
      }
    });

    let projTouchStartX = 0;
    projectsCarousel.addEventListener('touchstart', (e) => {
      projTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    projectsCarousel.addEventListener('touchend', (e) => {
      const diff = projTouchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        updateProjectsDeck(activeProjectIdx + (diff > 0 ? 1 : -1));
      }
    }, { passive: true });

    projectDialogClose?.addEventListener('click', () => projectDialog?.close());
    projectDialog?.addEventListener('click', (e) => {
      if (e.target === projectDialog) projectDialog.close();
    });

    updateProjectsDeck(activeProjectIdx);
  }

  // --------------------------------------------------------------------------
  // 12. SCROLL REVEAL OBSERVER
  // --------------------------------------------------------------------------
  const rvElements = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    rvElements.forEach(el => observer.observe(el));
  }
});



