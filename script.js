(() => {
  const WA_NUMBER = '923123774418';
  const DARAZ_URL = 'https://s.daraz.pk/s.28nfg';

  // 1. Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      document.body.classList.toggle('menu-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
      document.body.classList.remove('menu-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // 2. Scroll Reveal (.reveal)
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      revealEls.forEach(el => observer.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('visible'));
    }
  }

  // 3. FAQ Accordion with smooth maxHeight
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      if (!item) return;
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.toggle('open');
      if (answer) {
        answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
      }
    });
  });

  // 4. Magnetic Buttons (.magnetic)
  document.querySelectorAll('.magnetic').forEach(button => {
    button.addEventListener('mousemove', event => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });

  // 5. Contact Form -> WhatsApp
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const interest = String(data.get('interest') || '').trim();
      const message = String(data.get('message') || '').trim();

      const rawText =
        `Hello! I am interested in your services. Please share more details.\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Interest: ${interest}\n` +
        `Message: ${message}`;

      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(rawText)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 6. ZAYNIII COLLECTION AI Assistant (Universal + Brand + Privacy Guard)
  const ensureAiWidget = () => {
    let drawer = document.getElementById('aiDrawer');
    let toggleBtn = document.getElementById('aiToggleBtn');

    if (!drawer || !toggleBtn) {
      if (!document.getElementById('zaynii-ai-styles')) {
        const style = document.createElement('style');
        style.id = 'zaynii-ai-styles';
        style.textContent = `
          .z-ai-dock { position: fixed; right: 18px; bottom: 86px; z-index: 960; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; font-family: inherit; }
          .z-ai-btn { width: 52px; height: 52px; border-radius: 50%; border: 0; cursor: pointer; background: linear-gradient(135deg, #2563eb, #06b6d4); color: #fff; font-weight: 800; font-size: 0.78rem; box-shadow: 0 10px 24px rgba(15,23,42,0.22); transition: transform 0.2s ease; }
          .z-ai-btn:hover { transform: translateY(-3px) scale(1.05); }
          .z-ai-drawer { width: min(350px, calc(100vw - 32px)); background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; box-shadow: 0 16px 34px rgba(15,23,42,0.16); overflow: hidden; display: none; flex-direction: column; }
          .z-ai-drawer.open { display: flex; }
          .z-ai-head { background: #0f172a; color: #fff; padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; font-weight: 700; font-size: 0.88rem; }
          .z-ai-head button { border: 0; background: transparent; color: #fff; font-size: 1rem; cursor: pointer; }
          .z-ai-body { padding: 12px; max-height: 270px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px; background: #f8fafc; font-size: 0.84rem; line-height: 1.5; }
          .z-ai-bot { background: #fff; border: 1px solid #e2e8f0; color: #0f172a; border-radius: 10px; padding: 9px 11px; white-space: pre-line; }
          .z-ai-user { align-self: flex-end; background: #0f172a; color: #fff; border-radius: 10px; padding: 8px 11px; max-width: 85%; }
          .z-ai-form { display: flex; border-top: 1px solid #e2e8f0; background: #fff; }
          .z-ai-form input { flex: 1; border: 0; padding: 10px 12px; font-size: 0.84rem; outline: none; }
          .z-ai-form button { border: 0; background: #eab308; color: #0f172a; font-weight: 700; padding: 0 14px; cursor: pointer; }
        `;
        document.head.appendChild(style);
      }

      const dock = document.createElement('div');
      dock.className = 'z-ai-dock';
      dock.innerHTML = `
        <div class="z-ai-drawer" id="aiDrawer" role="dialog" aria-label="ZAYNIII AI Assistant">
          <div class="z-ai-head">
            <span>ZAYNIII COLLECTION AI</span>
            <button type="button" id="aiCloseBtn" aria-label="Close AI">✕</button>
          </div>
          <div class="z-ai-body" id="aiBody">
            <div class="z-ai-bot">Assalam-o-Alaikum! Main bilkul theek hoon, aap kaise hain? Aap mujh se ZAYNIII COLLECTION, ordering, styling, Pakistan delivery, ya kisi bhi topic ke baray mein pooch sakte hain.</div>
          </div>
          <form class="z-ai-form" id="aiForm">
            <input type="text" id="aiInput" placeholder="Kuch bhi poochain..." required>
            <button type="submit">Send</button>
          </form>
        </div>
        <button type="button" class="z-ai-btn" id="aiToggleBtn" aria-label="Open AI Assistant">AI</button>
      `;
      document.body.appendChild(dock);
      drawer = document.getElementById('aiDrawer');
      toggleBtn = document.getElementById('aiToggleBtn');
    }

    return {
      drawer,
      toggleBtn,
      closeBtn: document.getElementById('aiCloseBtn'),
      form: document.getElementById('aiForm'),
      input: document.getElementById('aiInput'),
      body: document.getElementById('aiBody')
    };
  };

  const aiUi = ensureAiWidget();

  const appendAiMsg = (text, sender) => {
    if (!aiUi.body) return;
    const msg = document.createElement('div');
    msg.className = sender === 'user' ? 'msg-user z-ai-user' : 'msg-bot z-ai-bot';
    msg.textContent = text;
    aiUi.body.appendChild(msg);
    aiUi.body.scrollTop = aiUi.body.scrollHeight;
  };

  const trySimpleMath = (raw) => {
    const cleaned = raw.trim().toLowerCase().replace(/^(calculate|solve|what is|kitna hota hai)\s+/i, '');
    if (!/^[0-9+\-*/().%\s^]+$/.test(cleaned) || !/[+\-*/%^]/.test(cleaned)) return null;
    try {
      const expr = cleaned.replace(/\^/g, '**');
      const result = Function(`"use strict"; return (${expr});`)();
      if (typeof result === 'number' && Number.isFinite(result)) {
        return `Jawab: ${result}`;
      }
    } catch (_) {
      return null;
    }
    return null;
  };

  const generateAiAnswer = (question) => {
    const q = question.trim();
    const low = q.toLowerCase();

    // 1. Privacy / personal info guardrail
    if (
      /\b(owner|personal|address|home address|cnic|password|bank|private|who owns|malik|ghar ka pata)\b/i.test(low) ||
      q.includes('پرسنل') ||
      q.includes('ذاتی')
    ) {
      return 'Main kisi ki bhi personal ya private detail share nahi kar sakta. Aap mujh se ZAYNIII COLLECTION ki services, ordering, styling, Pakistan delivery, ya kisi bhi general sawal ke baray mein pooch sakte hain.';
    }

    // 2. Greetings
    const isGreeting = /\b(salam|assalam|hi|hello|hey|aoa|kya hal|kaise ho|how are you)\b/i.test(low) || q.includes('سلام') || q.includes('حال');
    if (isGreeting && low.split(/\s+/).length <= 5) {
      return 'Wa Alaikum Assalam! Main bilkul theek hoon, shukriya. Aap kaise hain? Batayein, main aapki kya madad kar sakta hoon?';
    }

    // 3. Simple math check
    const mathAns = trySimpleMath(q);
    if (mathAns) return mathAns;

    // 4. Delivery across Pakistan / Daraz
    if (
      /\b(deliver|delivery|shipping|online|pakistan|city|shehar|daraz)\b/i.test(low) ||
      q.includes('پہنچا') ||
      q.includes('پاکستان') ||
      q.includes('ڈیلیوری')
    ) {
      return `Ji haan, ZAYNIII COLLECTION poore Pakistan mein delivery karta hai. Aap WhatsApp (+${WA_NUMBER}) ya Daraz ke zariye order kar sakte hain.\nDaraz Link: ${DARAZ_URL}`;
    }

    // 5. Contact & availability
    if (/\b(contact|phone|whatsapp|number|hours|availability|monday|sunday|call)\b/i.test(low)) {
      return `Aap hamare WhatsApp / Phone (+92 312 3774418) par Monday — Sunday rabta kar sakte hain ya contact form ke zariye WhatsApp message bhej sakte hain.`;
    }

    // 6. Collection, styling, services, ordering, occasions
    if (/\b(collection|women|men|kids|children|accessories|styling|style|order|ordering|enquire|occasion|service|process|why us|testimonial|faq)\b/i.test(low)) {
      return `ZAYNIII COLLECTION women, men, kids collection, accessories, aur personal styling assistance provide karta hai. Order ya styling ke liye WhatsApp (+92 312 3774418) ya contact form use karein, aur online shopping ke liye Daraz (${DARAZ_URL}) visit kar sakte hain.`;
    }

    // 7. General helpful response for any other topic
    return `Aapka sawal "${q}" ke baray mein hai: main har cheez ka jawab dene ki koshish karta hoon. Agar aap ZAYNIII COLLECTION ki products, styling, ya Pakistan delivery ke baray mein detail chahte hain to pooch sakte hain, ya kisi aur topic par bhi mazeed wazahat maang sakte hain.`;
  };

  aiUi.toggleBtn?.addEventListener('click', () => {
    aiUi.drawer?.classList.toggle('open');
    if (aiUi.drawer?.classList.contains('open')) {
      aiUi.input?.focus();
    }
  });

  aiUi.closeBtn?.addEventListener('click', () => {
    aiUi.drawer?.classList.remove('open');
  });

  aiUi.form?.addEventListener('submit', event => {
    event.preventDefault();
    const text = (aiUi.input?.value || '').trim();
    if (!text) return;
    appendAiMsg(text, 'user');
    appendAiMsg(generateAiAnswer(text), 'bot');
    if (aiUi.input) aiUi.input.value = '';
  });
})();