/* ==========================================================================
   Anitta Maria Joseph — Portfolio JavaScript
   All interactivity: navbar scroll, typing effect, filters,
   form validation, scroll reveal, copy email, etc.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ====================== DATA ======================
  const roles = [
    'Flutter Mobile Developer',
    'Frontend Web Developer',
    'UI/UX Designer',
    'React Developer',
    'Dart Programmer',
  ];

  // ====================== NAVBAR SCROLL ======================
  const navbar = document.getElementById('mainNavbar');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Sticky glass effect
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active nav link
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // init

  // Close offcanvas on nav link click (mobile)
  const offcanvasEl = document.getElementById('mobileNav');
  const offcanvasInstance = (offcanvasEl && typeof bootstrap !== 'undefined')
    ? bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl)
    : null;

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (offcanvasInstance && offcanvasEl.classList.contains('show')) {
        offcanvasInstance.hide();
      }
    });
  });

  // ====================== TYPING EFFECT ======================
  const typingEl = document.getElementById('typingText');
  if (typingEl) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseTime = 1800;

    function typeEffect() {
      const current = roles[roleIndex];

      if (!isDeleting) {
        typingEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          setTimeout(() => { isDeleting = true; typeEffect(); }, pauseTime);
          return;
        }
        setTimeout(typeEffect, typeSpeed);
      } else {
        typingEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(typeEffect, 300);
          return;
        }
        setTimeout(typeEffect, deleteSpeed);
      }
    }

    typeEffect();
  }

  // ====================== PROFILE IMAGE FALLBACK ======================
  const profileImg = document.getElementById('profilePhoto');
  if (profileImg) {
    profileImg.addEventListener('error', () => {
      profileImg.style.display = 'none';
      const fallback = document.getElementById('profileFallback');
      if (fallback) fallback.style.display = 'flex';
    });
  }

  // ====================== PROJECT FILTER ======================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-col');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          card.style.display = '';
          // Trigger re-animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ====================== SKILL BAR ANIMATION ======================
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  function animateSkillBars() {
    skillBars.forEach(bar => {
      const rect = bar.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50 && !bar.classList.contains('animated')) {
        bar.classList.add('animated');
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
      }
    });
  }

  window.addEventListener('scroll', animateSkillBars, { passive: true });
  animateSkillBars(); // init

  // ====================== COPY EMAIL ======================
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = 'anittajoseph339@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        copyBtn.textContent = '✅ Copied!';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = '📋 Copy Email: ' + email;
          copyBtn.classList.remove('copied');
        }, 2000);
      }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copyBtn.textContent = '✅ Copied!';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = '📋 Copy Email: ' + email;
          copyBtn.classList.remove('copied');
        }, 2000);
      });
    });
  }

  // ====================== CONTACT FORM VALIDATION ======================
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const formWrapper = document.getElementById('formWrapper');

  if (contactForm) {
    const fields = {
      name: { el: document.getElementById('formName'), err: document.getElementById('errName') },
      email: { el: document.getElementById('formEmail'), err: document.getElementById('errEmail') },
      subject: { el: document.getElementById('formSubject'), err: document.getElementById('errSubject') },
      message: { el: document.getElementById('formMessage'), err: document.getElementById('errMessage') },
    };

    const charCount = document.getElementById('charCount');
    if (fields.message.el && charCount) {
      fields.message.el.addEventListener('input', () => {
        charCount.textContent = fields.message.el.value.length + ' chars';
      });
    }

    // Clear error on input
    Object.values(fields).forEach(f => {
      if (f.el) {
        f.el.addEventListener('input', () => {
          f.el.classList.remove('is-invalid');
          if (f.err) f.err.textContent = '';
        });
      }
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      let valid = true;

      // Name
      if (!fields.name.el.value.trim()) {
        fields.name.el.classList.add('is-invalid');
        fields.name.err.textContent = 'Name is required';
        valid = false;
      }

      // Email
      const emailVal = fields.email.el.value.trim();
      if (!emailVal) {
        fields.email.el.classList.add('is-invalid');
        fields.email.err.textContent = 'Email is required';
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        fields.email.el.classList.add('is-invalid');
        fields.email.err.textContent = 'Invalid email address';
        valid = false;
      }

      // Subject
      if (!fields.subject.el.value.trim()) {
        fields.subject.el.classList.add('is-invalid');
        fields.subject.err.textContent = 'Subject is required';
        valid = false;
      }

      // Message
      const msgVal = fields.message.el.value.trim();
      if (!msgVal) {
        fields.message.el.classList.add('is-invalid');
        fields.message.err.textContent = 'Message is required';
        valid = false;
      } else if (msgVal.length < 20) {
        fields.message.el.classList.add('is-invalid');
        fields.message.err.textContent = 'Message must be at least 20 characters';
        valid = false;
      }

      if (!valid) return;

      // Simulate submit
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

      await new Promise(r => setTimeout(r, 1500));

      submitBtn.disabled = false;
      submitBtn.innerHTML = '✈ Send Message';

      // Show success
      formWrapper.style.display = 'none';
      formSuccess.style.display = 'block';
    });
  }

  // Send Another button
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');
  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      formSuccess.style.display = 'none';
      formWrapper.style.display = 'block';
      contactForm.reset();
      const charCount = document.getElementById('charCount');
      if (charCount) charCount.textContent = '0 chars';
    });
  }

  // ====================== SCROLL REVEAL ======================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // ====================== SMOOTH SCROLL FOR ANCHORS ======================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ====================== RESUME AUTO DOWNLOAD ======================
  function triggerBlobDownload(blob, fileName) {
    const blobUrl = URL.createObjectURL(blob);
    const tempLink = document.createElement('a');
    tempLink.href = blobUrl;
    tempLink.download = fileName;
    tempLink.style.display = 'none';
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
  }

  function base64ToPdfBlob(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: 'application/pdf' });
  }

  document.querySelectorAll('.btn-resume').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      if (offcanvasInstance && offcanvasEl.classList.contains('show')) {
        offcanvasInstance.hide();
      }

      const fileUrl = btn.getAttribute('href');
      const fileName = btn.getAttribute('download') || 'Anitta_Maria_Joseph_Resume.pdf';

      if (window.RESUME_PDF_BASE64) {
        e.preventDefault();
        triggerBlobDownload(base64ToPdfBlob(window.RESUME_PDF_BASE64), fileName);
        return;
      }

      if (!fileUrl || fileUrl === '#' || window.location.protocol === 'file:') {
        return;
      }

      e.preventDefault();
      try {
        const res = await fetch(fileUrl);
        if (!res.ok) throw new Error('Download failed');
        const blob = await res.blob();
        triggerBlobDownload(blob, fileName);
      } catch {
        const fallbackLink = document.createElement('a');
        fallbackLink.href = fileUrl;
        fallbackLink.download = fileName;
        document.body.appendChild(fallbackLink);
        fallbackLink.click();
        document.body.removeChild(fallbackLink);
      }
    });
  });

  // ====================== PAGE LOAD ANIMATION ======================
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

});

