/**
 * Ghanashyam Budhathoki — Developer Portfolio
 * Core JavaScript: Navigation, Editorial Project Renderer, Search & Filter, Form Handler & Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const copyrightYear = document.getElementById('copyright-year');
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  const nepalTimeElements = document.querySelectorAll('.nepal-time');
  if (nepalTimeElements.length > 0) {
    const nepalTimeFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h12'
    });
    const updateNepalTime = () => {
      const currentTime = new Date();
      nepalTimeElements.forEach(element => {
        element.textContent = nepalTimeFormatter.format(currentTime);
        element.dateTime = currentTime.toISOString();
      });
    };

    updateNepalTime();
    window.setInterval(updateNepalTime, 1000);
  }

  const visitorDialog = document.getElementById('visitor-dialog');
  const visitorWelcome = document.getElementById('visitor-welcome');
  const visitorNameForm = document.getElementById('visitor-name-form');
  const visitorNameInput = document.getElementById('visitor-name');
  const visitorDialogTitle = document.getElementById('visitor-dialog-title');
  const visitorDialogMessage = document.getElementById('visitor-dialog-message');
  const returningVisitorActions = document.getElementById('returning-visitor-actions');
  const visitorStorageError = document.getElementById('visitor-storage-error');
  const visitorStorageKey = 'ghanashyam-portfolio-visitor-name';

  if (
    visitorDialog &&
    visitorWelcome &&
    visitorNameForm &&
    visitorNameInput &&
    visitorDialogTitle &&
    visitorDialogMessage &&
    returningVisitorActions &&
    visitorStorageError
  ) {
    let savedVisitorName = '';

    try {
      savedVisitorName = localStorage.getItem(visitorStorageKey)?.trim() || '';
    } catch (error) {
      visitorStorageError.hidden = false;
      visitorStorageError.textContent = 'Your browser is blocking saved visitor details. You can still browse the website.';
    }

    const showVisitorWelcome = (name) => {
      visitorWelcome.textContent = `Welcome, ${name}.`;
      visitorWelcome.hidden = false;
    };

    const closeVisitorDialog = () => {
      visitorDialog.hidden = true;
      document.body.style.overflow = '';
    };

    const dismissButtons = visitorDialog.querySelectorAll('[data-visitor-dismiss]');
    dismissButtons.forEach(button => {
      button.addEventListener('click', closeVisitorDialog);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !visitorDialog.hidden) {
        closeVisitorDialog();
      }
    });

    visitorDialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;

      const focusableElements = Array.from(visitorDialog.querySelectorAll('button:not([disabled]), input:not([disabled])'))
        .filter(element => element.offsetParent !== null);
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    });

    if (savedVisitorName) {
      showVisitorWelcome(savedVisitorName);
      visitorDialogTitle.textContent = `Welcome back, ${savedVisitorName}!`;
      visitorDialogMessage.textContent = 'It’s great to have you back. Take a look around and see what’s new.';
      visitorNameForm.hidden = true;
      returningVisitorActions.hidden = false;
      visitorDialog.hidden = false;
      document.body.style.overflow = 'hidden';
      returningVisitorActions.querySelector('button')?.focus();
    } else {
      visitorDialog.hidden = false;
      document.body.style.overflow = 'hidden';
      visitorNameInput.focus();
    }

    visitorNameForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = visitorNameInput.value.trim();

      if (!name) {
        visitorNameInput.focus();
        return;
      }

      try {
        localStorage.setItem(visitorStorageKey, name);
      } catch (error) {
        visitorStorageError.hidden = false;
        visitorNameInput.focus();
        return;
      }

      visitorStorageError.hidden = true;
      showVisitorWelcome(name);
      closeVisitorDialog();
    });
  }

  const exitDialog = document.getElementById('exit-dialog');
  if (exitDialog) {
    let exitPromptShown = false;
    let closeAttemptBlocked = false;
    let previousScrollY = window.scrollY;
    let maximumScrollY = window.scrollY;

    const closeExitDialog = () => {
      exitDialog.hidden = true;
      document.body.style.overflow = '';
    };

    const showExitDialog = () => {
      if (exitPromptShown || (visitorDialog && !visitorDialog.hidden)) return;

      exitPromptShown = true;
      exitDialog.hidden = false;
      document.body.style.overflow = 'hidden';
      exitRecommendationLink?.focus();
    };

    const exitRecommendationContent = document.getElementById('exit-recommendation-content');
    const exitGoodbyeContent = document.getElementById('exit-goodbye-content');
    const maybeNextTimeButton = document.getElementById('maybe-next-time');
    const closeWebsiteButton = document.getElementById('close-website');
    const exitCloseFallback = document.getElementById('exit-close-fallback');

    maybeNextTimeButton?.addEventListener('click', () => {
      if (!exitRecommendationContent || !exitGoodbyeContent) return;

      exitRecommendationContent.hidden = true;
      exitGoodbyeContent.hidden = false;
      exitDialog.setAttribute('aria-labelledby', 'exit-goodbye-title');
      exitDialog.setAttribute('aria-describedby', 'exit-goodbye-message');
      closeWebsiteButton?.focus();
    });

    closeWebsiteButton?.addEventListener('click', () => {
      if (closeAttemptBlocked) {
        closeExitDialog();
        return;
      }

      window.close();
      window.setTimeout(() => {
        if (window.closed) return;

        closeAttemptBlocked = true;
        if (exitCloseFallback) exitCloseFallback.hidden = false;
        const closeButtonLabel = closeWebsiteButton.querySelector('span');
        if (closeButtonLabel) closeButtonLabel.textContent = 'Close this message';
        closeWebsiteButton.focus();
      }, 100);
    });

    exitDialog.querySelectorAll('[data-exit-dismiss]').forEach(button => {
      button.addEventListener('click', closeExitDialog);
    });

    const exitRecommendationLink = exitDialog.querySelector('a');
    exitDialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeExitDialog();
      } else if (event.key === 'Tab') {
        const focusableElements = Array.from(exitDialog.querySelectorAll('a[href], button:not([disabled])'))
          .filter(element => element.offsetParent !== null);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    });

    document.addEventListener('mouseout', (event) => {
      if (
        exitPromptShown ||
        event.relatedTarget !== null ||
        event.clientY > 0
      ) {
        return;
      }

      showExitDialog();
    });

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
        window.matchMedia('(max-width: 768px)').matches;
      const scrolledBackToTop = currentScrollY < previousScrollY &&
        maximumScrollY > 150 &&
        currentScrollY < 120;
      const reachedBottom = currentScrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 80;

      maximumScrollY = Math.max(maximumScrollY, currentScrollY);
      previousScrollY = currentScrollY;

      if (isMobile && (scrolledBackToTop || reachedBottom)) {
        showExitDialog();
      }
    }, { passive: true });
  }

  /* ==========================================================================
     1. PROJECTS DATA
     ========================================================================== */
  const projectsData = [
    {
      name: "Byapari OS",
      number: "01",
      category: "Full-Stack",
      categoryLabel: "Business Operations · Business Management Platform",
      description: "Byapari OS is an all-in-one business management platform designed to simplify business operations. Featuring sales, billing, inventory, finance, customer management, and analytics, it empowers businesses with a smarter, more efficient way to manage everything in one place.",
      highlights: ["Sales Management", "Billing & Invoicing", "Inventory Control", "Finance Tracking", "Customer Management", "Analytics"],
      tech: ["Dart", "Flutter", "Node.js", "MongoDB", "Express", "Tailwind CSS", "Analytics"],
      status: "Live",
      featured: true,
      liveUrl: "",
      playStoreUrl: "https://play.google.com/store/apps/details?id=byaparios.gorkhabyte.myapp",
      githubUrl: ""
    },
    {
      name: "Growlly",
      number: "02",
      category: "Mobile",
      categoryLabel: "Productivity · Habit & Goal Tracking",
      description: "A productivity application designed to help people turn their ambitions into consistent daily actions. It brings goals, milestones, daily routines, tasks, and focus sessions together in one organized space, helping users build better habits and track their personal progress.",
      highlights: ["Goal Management", "Daily Routines", "Milestones", "Focus Timer", "Progress Tracking"],
      tech: ["Flutter", "Firebase", "Dart"],
      status: "Live",
      featured: true,
      liveUrl: "",
      playStoreUrl: "https://play.google.com/store/apps/details?id=growly.ghanashyam.myapp",
      githubUrl: ""
    },
    {
      name: "Recipe Mix",
      number: "03",
      categoryLabel: "Food & Lifestyle · Recipe Discovery",
      category: "Mobile",
      description: "A modern recipe discovery application that makes everyday cooking easier and more enjoyable. Users can explore recipes based on ingredients, cuisine, dietary preferences, cooking time, and difficulty. It also features personalized meal suggestions, quick recipes, and an AI-powered Food Coach for discovering creative meal ideas.",
      highlights: ["Recipe Discovery", "Smart Search", "AI Food Coach", "Personalized Suggestions", "Meal Ideas"],
      tech: ["Dart", "Flutter", "Node.js", "AI Integration", "REST APIs"],
      status: "Live",
      featured: true,
      liveUrl: "",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.ghanashyam.receipemix",
      githubUrl: ""
    },
    {
      name: "School Website",
      number: "04",
      categoryLabel: "Education · Web Development",
      category: "Web",
      description: "A modern school website designed to establish a strong digital presence for an educational institution. It provides an organized platform for presenting school information, academic offerings, announcements, activities, and essential information for students, parents, and visitors.",
      highlights: ["School Information", "Academic Overview", "Announcements", "Activities", "Responsive Design"],
      tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "React"],
      status: "Live",
      featured: false,
      liveUrl: "https://shree-tribeni-secondary-school.vercel.app",
      playStoreUrl: "",
      githubUrl: ""
    },
    {
      name: "Tribeni School",
      number: "05",
      categoryLabel: "Education · School Management Application",
      category: "Full-Stack",
      description: "A school management application designed to connect students, teachers, parents, and school administrators through a unified digital platform. Teachers and parents can chat directly, while attendance can be recorded offline and automatically synced when an internet connection is available.",
      highlights: ["Role-Based Access", "Teacher-Parent Chat", "Offline Attendance", "Automatic Sync", "School Administration"],
      tech: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Role-Based Auth"],
      status: "Coming Soon",
      featured: false,
      liveUrl: "",
      playStoreUrl: "",
      githubUrl: ""
    },
    {
      name: "Guff Sansar",
      number: "06",
      categoryLabel: "Social Networking · Anonymous Confessions",
      category: "Mobile",
      description: "An anonymous social platform where people can freely share thoughts, personal experiences, secrets, and confessions without revealing their identities. Built around community discussions and topic-based spaces, it creates an environment for authentic conversations, shared experiences, and meaningful connections.",
      highlights: ["Anonymous Confessions", "Community Rooms", "Personalized Feed", "Interactive Discussions", "AI Companion", "Private Journal"],
      tech: ["Dart", "Flutter", "Node.js", "Firebase", "AI Integration"],
      status: "Live",
      featured: false,
      liveUrl: "",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.gorkhabyte.guffsansar",
      githubUrl: ""
    }
  ];

  /* ==========================================================================
     2. NAVIGATION & HEADER BEHAVIOR
     ========================================================================== */
  const nav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Nav scroll detection
  const handleNavScroll = () => {
    if (window.scrollY > 30) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Active section indicator via scroll position
  const updateActiveNavLink = () => {
    const scrollPos = window.scrollY + 180;
    
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  // Mobile menu toggle
  let isMenuOpen = false;
  const toggleMobileMenu = (open) => {
    isMenuOpen = typeof open === 'boolean' ? open : !isMenuOpen;
    if (isMenuOpen) {
      mobileMenu.classList.remove('menu-closed');
      mobileMenu.classList.add('menu-open');
      mobileMenuBtn.classList.add('hamburger-active');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenu.classList.add('menu-closed');
      mobileMenu.classList.remove('menu-open');
      mobileMenuBtn.classList.remove('hamburger-active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
    
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleMobileMenu(false);
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        toggleMobileMenu(false);
      }
    });
  }

  /* ==========================================================================
     3. INTERSECTION OBSERVER ENTRANCE ANIMATIONS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('reveal-visible'));
  }

  /* ==========================================================================
     4. EDITORIAL PROJECTS RENDERER, FILTERING & SEARCH
     ========================================================================== */
  const projectsContainer = document.getElementById('projects-list');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('project-search');
  const noResultsEl = document.getElementById('projects-no-results');
  const projectCountEl = document.getElementById('project-count');

  let currentFilter = 'All';
  let currentSearch = '';

  const getStatusBadgeHtml = (status) => {
    switch (status) {
      case 'Live':
        return `<span class="badge-status badge-status-live" title="Project is currently active and deployed"><span class="status-dot"></span>Live</span>`;
      case 'In Development':
        return `<span class="badge-status badge-status-dev" title="Actively being developed"><span class="status-dot"></span>In Development</span>`;
      case 'Open Source':
        return `<span class="badge-status badge-status-opensource" title="Open source software"><span class="status-dot"></span>Open Source</span>`;
      case 'Coming Soon':
        return `<span class="badge-status badge-status-soon" title="Coming soon"><span class="status-dot"></span>Coming Soon</span>`;
      default:
        return `<span class="badge-status" style="background:#222; color:#aaa;">${status}</span>`;
    }
  };

  const formatProjectStartDate = (startDate) => {
    const formattedDate = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    }).format(new Date(startDate));

    return `${formattedDate} NPT`;
  };

  const getProjectCountdownMarkup = (project) => {
    if (!project.launchDate) return '';

    const launchDate = new Date(project.launchDate).getTime();
    const diffMs = Math.max(0, launchDate - Date.now());
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.ceil(diffMs / 86400000);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const isFinished = diffMs <= 0;

    return `
      <div class="project-countdown ${isFinished ? 'countdown-finished' : ''}" data-project-countdown="${project.launchDate}" data-project-start="${project.startDate}">
        <div class="project-countdown-heading">
          <span class="project-countdown-label">${isFinished ? 'Launch status' : 'Development countdown'}</span>
          ${isFinished ? '' : '<span class="project-countdown-estimate">63 days total</span>'}
        </div>
        <div class="project-countdown-timer">
          <div class="countdown-box"><strong>${days}</strong><span>Days</span></div>
          <div class="countdown-box"><strong>${String(hours).padStart(2, '0')}</strong><span>Hrs</span></div>
          <div class="countdown-box"><strong>${String(minutes).padStart(2, '0')}</strong><span>Min</span></div>
          <div class="countdown-box"><strong>${String(seconds).padStart(2, '0')}</strong><span>Sec</span></div>
        </div>
        <small>${isFinished ? 'Available on Play Store · Check it out' : `63 day build window · Started ${formatProjectStartDate(project.startDate)}`}</small>
      </div>
    `;
  };

  const updateProjectCountdowns = () => {
    const countdownEls = document.querySelectorAll('[data-project-countdown]');

    countdownEls.forEach((element) => {
      const targetMs = new Date(element.dataset.projectCountdown).getTime();
      const diffMs = targetMs - Date.now();
      const isFinished = diffMs <= 0;
      const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
      const days = Math.ceil(Math.max(0, diffMs) / 86400000);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      const label = element.querySelector('.project-countdown-label');
      const boxes = element.querySelectorAll('.countdown-box strong');
      const note = element.querySelector('small');

      if (!label || boxes.length !== 4 || !note) return;

      if (isFinished) {
        element.classList.add('countdown-finished');
        label.textContent = 'Launch status';
        boxes[0].textContent = '0';
        boxes[1].textContent = '00';
        boxes[2].textContent = '00';
        boxes[3].textContent = '00';
        note.textContent = 'Available on Play Store · Check it out';
        return;
      }

      element.classList.remove('countdown-finished');
      label.textContent = 'Development countdown';
      boxes[0].textContent = String(days);
      boxes[1].textContent = String(hours).padStart(2, '0');
      boxes[2].textContent = String(minutes).padStart(2, '0');
      boxes[3].textContent = String(seconds).padStart(2, '0');
      note.textContent = `63 day build window · Started ${formatProjectStartDate(element.dataset.projectStart)}`;
    });
  };

  const getLinksHtml = (project) => {
    const links = [];
    
    if (project.liveUrl) {
      const isPlaceholder = project.liveUrl.includes('[FILL');
      links.push(`
        <a href="${isPlaceholder ? '#contact' : project.liveUrl}" 
           target="${isPlaceholder ? '_self' : '_blank'}" 
           rel="noopener noreferrer" 
           class="editorial-link"
           title="${isPlaceholder ? 'Placeholder: ' + project.liveUrl : 'Visit Live Site'}">
          <span>Live Site</span>
          ${isPlaceholder ? '<span class="fill-badge">[FILL]</span>' : ''}
          <svg class="arrow-icon w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>
      `);
    }

    if (project.githubUrl) {
      const isPlaceholder = project.githubUrl.includes('[FILL');
      links.push(`
        <a href="${isPlaceholder ? '#contact' : project.githubUrl}" 
           target="${isPlaceholder ? '_self' : '_blank'}" 
           rel="noopener noreferrer" 
           class="editorial-link"
           title="${isPlaceholder ? 'Placeholder: ' + project.githubUrl : 'View Source Code'}">
          <span>GitHub</span>
          ${isPlaceholder ? '<span class="fill-badge">[FILL]</span>' : ''}
          <svg class="arrow-icon w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>
      `);
    }

    if (project.playStoreUrl) {
      const isPlaceholder = project.playStoreUrl.includes('[FILL');
      links.push(`
        <a href="${isPlaceholder ? '#contact' : project.playStoreUrl}" 
           target="${isPlaceholder ? '_self' : '_blank'}" 
           rel="noopener noreferrer" 
           class="editorial-link"
           title="${isPlaceholder ? 'Placeholder: ' + project.playStoreUrl : 'View on Google Play Store'}">
          <span>Play Store</span>
          ${isPlaceholder ? '<span class="fill-badge">[FILL]</span>' : ''}
          <svg class="arrow-icon w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>
      `);
    }

    return links.join('<span class="text-[#383838] select-none mx-1">/</span>');
  };

  const renderProjects = (filter = 'All', search = '') => {
    if (!projectsContainer) return;

    const filtered = projectsData.filter(project => {
      // Category / Status filter
      let matchesFilter = false;
      if (filter === 'All') {
        matchesFilter = true;
      } else if (filter === 'Open Source') {
        matchesFilter = project.status === 'Open Source';
      } else {
        matchesFilter = project.category.toLowerCase() === filter.toLowerCase();
      }

      // Search query filter (matches name, description, tech stack, category)
      let matchesSearch = true;
      if (search.trim() !== '') {
        const query = search.toLowerCase().trim();
        const techMatch = project.tech.some(t => t.toLowerCase().includes(query));
        const nameMatch = project.name.toLowerCase().includes(query);
        const descMatch = project.description.toLowerCase().includes(query);
        const catMatch = project.category.toLowerCase().includes(query);
        matchesSearch = techMatch || nameMatch || descMatch || catMatch;
      }

      return matchesFilter && matchesSearch;
    });

    // Update count display
    if (projectCountEl) {
      projectCountEl.textContent = `${filtered.length} of ${projectsData.length}`;
    }

    if (filtered.length === 0) {
      projectsContainer.innerHTML = '';
      if (noResultsEl) noResultsEl.classList.remove('hidden');
      return;
    }

    if (noResultsEl) noResultsEl.classList.add('hidden');

    projectsContainer.innerHTML = filtered.map(project => {
      const isFeatured = project.featured;
      const featuredBadge = isFeatured 
        ? `<span class="inline-flex items-center gap-1 text-[0.65rem] font-mono uppercase tracking-wider text-[#C9A84C] bg-[#C9A84C]/10 px-2 py-0.5 rounded border border-[#C9A84C]/30 mr-2">Featured</span>` 
        : '';
      const highlightsHtml = project.highlights 
        ? `<div class="flex flex-wrap gap-1.5 mt-3" aria-label="Key highlights">
            ${project.highlights.map(h => `<span class="highlight-tag">${h}</span>`).join('')}
           </div>` 
        : '';
      const buildingBadge = project.featureLabel
        ? `<span class="project-building-label">${project.featureLabel}</span>`
        : '';
      const countdownHtml = getProjectCountdownMarkup(project);

      return `
        <article class="project-row ${isFeatured ? 'featured-project py-8 md:py-10' : 'py-6 md:py-8'} px-4 sm:px-6 md:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            
            <!-- Left Column: Number & Project Name -->
            <div class="lg:col-span-5 flex items-baseline gap-4 md:gap-6">
              <span class="font-mono text-xs md:text-sm text-[#555555] tracking-widest select-none">${project.number}</span>
              <div class="flex-1">
                <div class="flex items-center flex-wrap gap-2 mb-1.5">
                  ${featuredBadge}
                  <span class="category-badge">${project.categoryLabel || project.category}</span>
                </div>
                <h3 class="font-display ${isFeatured ? 'text-3xl md:text-4xl lg:text-5xl' : 'text-2xl md:text-3xl lg:text-4xl'} font-bold text-[#F5F5F0] project-display-title">
                  ${project.name}
                </h3>
                ${buildingBadge}
              </div>
            </div>

            <!-- Middle Column: Description, Highlights & Tech Stack -->
            <div class="lg:col-span-4 flex flex-col justify-between">
              <p class="text-sm md:text-base text-[#8A8A8A] leading-relaxed mb-4">
                ${project.description}
              </p>
              ${countdownHtml}
              ${highlightsHtml}
              <div class="flex flex-wrap gap-1.5 mt-4" aria-label="Technologies used in ${project.name}">
                ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
            </div>

            <!-- Right Column: Status & Links -->
            <div class="lg:col-span-3 flex flex-col lg:items-end justify-between self-stretch gap-4">
              <div class="flex items-center gap-3">
                ${getStatusBadgeHtml(project.status)}
              </div>
              <div class="flex items-center flex-wrap gap-2 pt-2 lg:pt-0">
                ${getLinksHtml(project)}
              </div>
            </div>

          </div>
        </article>
      `;
    }).join('');

    updateProjectCountdowns();
  };

  // Initial render
  renderProjects(currentFilter, currentSearch);
  window.setInterval(updateProjectCountdowns, 1000);

  // Filter button handlers
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter') || 'All';
      renderProjects(currentFilter, currentSearch);
    });
  });

  // Search input debouncer
  let searchDebounceTimeout = null;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchDebounceTimeout);
      searchDebounceTimeout = setTimeout(() => {
        currentSearch = e.target.value;
        renderProjects(currentFilter, currentSearch);
      }, 200);
    });
  }

  /* ==========================================================================
     5. CONTACT FORM VALIDATION & FORMSPREE SUBMISSION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = document.getElementById('submit-btn-text');
  const btnSpinner = document.getElementById('submit-btn-spinner');

  if (contactForm) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Clear previous error/status states
      if (formStatus) {
        formStatus.classList.add('hidden');
        formStatus.innerHTML = '';
        formStatus.className = 'mt-4 p-4 rounded text-sm hidden';
      }

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const subjectInput = document.getElementById('form-subject');
      const messageInput = document.getElementById('form-message');
      const honeypotInput = document.getElementById('form-gotcha');

      // Reset invalid styles
      [nameInput, emailInput, messageInput].forEach(inp => {
        if (inp) inp.classList.remove('is-invalid');
      });

      // Honeypot check (anti-spam bot detection)
      if (honeypotInput && honeypotInput.value.trim() !== '') {
        console.warn('Bot detected via honeypot.');
        // Pretend it succeeded
        formStatus.classList.remove('hidden');
        formStatus.classList.add('bg-emerald-950/40', 'border', 'border-emerald-500/30', 'text-emerald-300');
        formStatus.textContent = 'Thank you! Your message has been sent successfully.';
        contactForm.reset();
        return;
      }

      // Client-side Validation
      let hasError = false;
      const errors = [];

      if (!nameInput || nameInput.value.trim().length === 0) {
        hasError = true;
        if (nameInput) nameInput.classList.add('is-invalid');
        errors.push('Please enter your name.');
      }

      if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
        hasError = true;
        if (emailInput) emailInput.classList.add('is-invalid');
        errors.push('Please enter a valid email address.');
      }

      if (!messageInput || messageInput.value.trim().length < 10) {
        hasError = true;
        if (messageInput) messageInput.classList.add('is-invalid');
        errors.push('Message should be at least 10 characters long.');
      }

      if (hasError) {
        if (formStatus) {
          formStatus.classList.remove('hidden');
          formStatus.classList.add('bg-rose-950/40', 'border', 'border-rose-500/30', 'text-rose-300');
          formStatus.innerHTML = errors.join('<br>');
        }
        return;
      }

      // Formspree submission
      const endpoint = contactForm.getAttribute('action') || 'https://formspree.io/f/[FILL - replace with your Formspree endpoint]';
      const isPlaceholderEndpoint = endpoint.includes('[FILL');

      // Set Loading UI state
      if (submitBtn) submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Sending...';
      if (btnSpinner) btnSpinner.classList.remove('hidden');

      try {
        const formData = {
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          subject: subjectInput ? subjectInput.value.trim() : 'New Portfolio Inquiry',
          message: messageInput.value.trim()
        };

        if (isPlaceholderEndpoint) {
          // Simulated submission when endpoint is still [FILL] placeholder
          await new Promise(resolve => setTimeout(resolve, 800));
          
          if (formStatus) {
            formStatus.classList.remove('hidden');
            formStatus.classList.add('bg-emerald-950/40', 'border', 'border-emerald-500/30', 'text-emerald-300');
            formStatus.innerHTML = `
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                <div>
                  <p class="font-medium">Message received! (Form Demo Mode)</p>
                  <p class="text-xs text-[#8A8A8A] mt-1">To receive real emails directly into your inbox, update the Formspree endpoint in <code>index.html</code> with your Formspree Form ID, or write to <a href="mailto:ghanashyambudhathokiofficial@gmail.com" class="text-[#C9A84C] underline">ghanashyambudhathokiofficial@gmail.com</a>.</p>
                </div>
              </div>
            `;
          }
          contactForm.reset();
        } else {
          // Real Formspree submission
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
          });

          if (response.ok) {
            if (formStatus) {
              formStatus.classList.remove('hidden');
              formStatus.classList.add('bg-emerald-950/40', 'border', 'border-emerald-500/30', 'text-emerald-300');
              formStatus.innerHTML = `
                <div class="flex items-center gap-2">
                  <svg class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                  <span>Thank you! Your message has been sent. I will respond to your email shortly.</span>
                </div>
              `;
            }
            contactForm.reset();
          } else {
            const data = await response.json();
            throw new Error(data.error || 'Server rejected the submission.');
          }
        }
      } catch (err) {
        console.error('Submission error:', err);
        if (formStatus) {
          formStatus.classList.remove('hidden');
          formStatus.classList.add('bg-rose-950/40', 'border', 'border-rose-500/30', 'text-rose-300');
          formStatus.innerHTML = `
            <div>
              <p class="font-medium">Failed to send message via form.</p>
              <p class="text-xs text-rose-200 mt-1">Please reach out directly at <a href="mailto:ghanashyambudhathokiofficial@gmail.com" class="underline text-[#C9A84C]">ghanashyambudhathokiofficial@gmail.com</a>.</p>
            </div>
          `;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Send Message';
        if (btnSpinner) btnSpinner.classList.add('hidden');
      }
    });
  }

  /* ==========================================================================
     6. BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top');
  
  if (backToTopBtn) {
    const handleScrollBtn = () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', handleScrollBtn, { passive: true });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     7. SMOOTH SCROLL FOR ANCHOR LINKS
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
