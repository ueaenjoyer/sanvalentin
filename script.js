/* ============================================================
   VALENTINE'S DAY SCROLL ANIMATION — SCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1.  INTERSECTION OBSERVER — Reveal on scroll
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');

        // Bloom flowers when garden section is revealed
        if (entry.target.closest('.section--garden')) {
          document.querySelectorAll('.flower').forEach(f => f.classList.add('bloomed'));
        }

        // Typewriter when message section is revealed
        if (entry.target.closest('.section--message')) {
          startTypewriter();
        }

        // Confetti when farewell section is revealed
        if (entry.target.closest('.section--farewell')) {
          startConfetti();
        }
      }
    });
  }, { threshold: 0.35 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ----------------------------------------------------------
     2.  PETAL CANVAS — Falling rose petals (Hero)
  ---------------------------------------------------------- */
  const petalCanvas = document.getElementById('petalCanvas');
  if (petalCanvas) {
    const ctx = petalCanvas.getContext('2d');
    let petals = [];
    const PETAL_COUNT = 45;
    const petalColors = ['#f48fb1', '#f06292', '#e91e63', '#ec407a', '#fce4ec', '#f8bbd0'];

    function resizePetalCanvas() {
      const section = petalCanvas.parentElement;
      petalCanvas.width = section.clientWidth;
      petalCanvas.height = section.clientHeight;
    }

    function createPetal() {
      return {
        x: Math.random() * petalCanvas.width,
        y: Math.random() * petalCanvas.height - petalCanvas.height,
        size: Math.random() * 10 + 5,
        speedY: Math.random() * 1.2 + 0.3,
        speedX: Math.random() * 0.8 - 0.4,
        rotation: Math.random() * 360,
        rotSpeed: Math.random() * 2 - 1,
        opacity: Math.random() * 0.5 + 0.4,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        sway: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayAmp: Math.random() * 1.5 + 0.5,
      };
    }

    function initPetals() {
      petals = [];
      for (let i = 0; i < PETAL_COUNT; i++) {
        const p = createPetal();
        p.y = Math.random() * petalCanvas.height; // spread them
        petals.push(p);
      }
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      // inner detail
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.ellipse(0, -p.size * 0.15, p.size * 0.4, p.size * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function animatePetals() {
      ctx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);
      petals.forEach(p => {
        p.sway += p.swaySpeed;
        p.x += p.speedX + Math.sin(p.sway) * p.swayAmp;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.y > petalCanvas.height + 20) {
          Object.assign(p, createPetal());
          p.y = -20;
        }

        drawPetal(p);
      });
      requestAnimationFrame(animatePetals);
    }

    resizePetalCanvas();
    initPetals();
    animatePetals();
    window.addEventListener('resize', () => { resizePetalCanvas(); });
  }

  /* ----------------------------------------------------------
     3.  STAR CANVAS — Twinkling stars + shooting star
  ---------------------------------------------------------- */
  const starCanvas = document.getElementById('starCanvas');
  if (starCanvas) {
    const sCtx = starCanvas.getContext('2d');
    let stars = [];
    let shootingStars = [];
    const STAR_COUNT = 160;

    function resizeStarCanvas() {
      const section = starCanvas.parentElement;
      starCanvas.width = section.clientWidth;
      starCanvas.height = section.clientHeight;
    }

    function initStars() {
      stars = [];
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * starCanvas.width,
          y: Math.random() * starCanvas.height,
          r: Math.random() * 1.8 + 0.3,
          brightness: Math.random(),
          speed: Math.random() * 0.01 + 0.003,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    function spawnShootingStar() {
      shootingStars.push({
        x: Math.random() * starCanvas.width * 0.7,
        y: Math.random() * starCanvas.height * 0.3,
        len: Math.random() * 100 + 60,
        speed: Math.random() * 8 + 6,
        angle: (Math.PI / 4) + Math.random() * 0.3,
        opacity: 1,
        life: 0,
        maxLife: 40 + Math.random() * 20,
      });
    }

    function animateStars() {
      sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

      // Stars
      stars.forEach(s => {
        s.phase += s.speed;
        const brightness = 0.4 + 0.6 * ((Math.sin(s.phase) + 1) / 2);
        sCtx.beginPath();
        sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        sCtx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
        sCtx.fill();

        // Glow
        if (s.r > 1.2) {
          sCtx.beginPath();
          sCtx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
          sCtx.fillStyle = `rgba(255, 255, 255, ${brightness * 0.08})`;
          sCtx.fill();
        }
      });

      // Shooting stars
      shootingStars.forEach((ss, i) => {
        ss.life++;
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.opacity = 1 - ss.life / ss.maxLife;

        sCtx.save();
        const grad = sCtx.createLinearGradient(
          ss.x, ss.y,
          ss.x - Math.cos(ss.angle) * ss.len,
          ss.y - Math.sin(ss.angle) * ss.len
        );
        grad.addColorStop(0, `rgba(255,255,255,${ss.opacity})`);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        sCtx.strokeStyle = grad;
        sCtx.lineWidth = 2;
        sCtx.beginPath();
        sCtx.moveTo(ss.x, ss.y);
        sCtx.lineTo(
          ss.x - Math.cos(ss.angle) * ss.len,
          ss.y - Math.sin(ss.angle) * ss.len
        );
        sCtx.stroke();
        sCtx.restore();

        if (ss.life >= ss.maxLife) shootingStars.splice(i, 1);
      });

      // Random shooting star
      if (Math.random() < 0.008) spawnShootingStar();

      requestAnimationFrame(animateStars);
    }

    resizeStarCanvas();
    initStars();
    animateStars();
    window.addEventListener('resize', () => { resizeStarCanvas(); initStars(); });
  }

  /* ----------------------------------------------------------
     4.  TYPEWRITER — John's message to Edith
  ---------------------------------------------------------- */
  const fullMessage = `Edith, en este día tan especial quiero que sepas cuánto significa tu amistad para mí. Iluminas cada habitación en la que entras y tu bondad hace del mundo un lugar mejor. A través de cada risa, cada conversación y cada momento que hemos compartido, me has demostrado lo que es la verdadera amistad. Por muchos más recuerdos juntos. ¡Feliz Día de San Valentín, querida amiga! 💐`;

  let typewriterStarted = false;

  function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;

    const el = document.getElementById('typewriterText');
    if (!el) return;

    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    el.appendChild(cursor);

    function type() {
      if (i < fullMessage.length) {
        // Insert character before cursor
        const char = fullMessage[i];
        el.insertBefore(document.createTextNode(char), cursor);
        i++;
        const delay = char === '.' || char === '!' || char === '?' ? 300 :
          char === ',' ? 150 :
            30 + Math.random() * 25;
        setTimeout(type, delay);
      } else {
        // Remove cursor, show signature
        setTimeout(() => {
          cursor.remove();
          const sig = document.querySelector('.message-card__signature');
          if (sig) sig.classList.add('show');
        }, 600);
      }
    }

    setTimeout(type, 800); // small delay after section reveal
  }

  /* ----------------------------------------------------------
     5.  CONFETTI CANVAS — Farewell celebration
  ---------------------------------------------------------- */
  const confettiCanvas = document.getElementById('confettiCanvas');
  let confettiStarted = false;

  function startConfetti() {
    if (confettiStarted || !confettiCanvas) return;
    confettiStarted = true;

    const cCtx = confettiCanvas.getContext('2d');
    const section = confettiCanvas.parentElement;
    confettiCanvas.width = section.clientWidth;
    confettiCanvas.height = section.clientHeight;

    const confettiColors = [
      '#e91e63', '#f06292', '#ffd700', '#ff5722', '#9c27b0',
      '#f48fb1', '#ffeb3b', '#ff9800', '#e040fb', '#ff1744',
      '#fce4ec', '#fff176', '#ce93d8',
    ];

    const pieces = [];
    const CONFETTI_COUNT = 120;

    for (let i = 0; i < CONFETTI_COUNT; i++) {
      pieces.push({
        x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 100,
        y: confettiCanvas.height / 2,
        vx: (Math.random() - 0.5) * 14,
        vy: -(Math.random() * 10 + 4),
        size: Math.random() * 8 + 4,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        rotation: Math.random() * 360,
        rotSpeed: Math.random() * 10 - 5,
        gravity: 0.12 + Math.random() * 0.06,
        opacity: 1,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
      });
    }

    function animateConfetti() {
      cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      let alive = false;

      pieces.forEach(p => {
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.rotation += p.rotSpeed;

        if (p.y > confettiCanvas.height + 20) {
          p.opacity -= 0.02;
        }

        if (p.opacity <= 0) return;
        alive = true;

        cCtx.save();
        cCtx.translate(p.x, p.y);
        cCtx.rotate((p.rotation * Math.PI) / 180);
        cCtx.globalAlpha = Math.max(0, p.opacity);
        cCtx.fillStyle = p.color;

        if (p.shape === 'rect') {
          cCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          cCtx.beginPath();
          cCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          cCtx.fill();
        }
        cCtx.restore();
      });

      if (alive) requestAnimationFrame(animateConfetti);
    }

    animateConfetti();

    // Respawn confetti every few seconds for continuous celebration
    setInterval(() => {
      pieces.forEach(p => {
        p.x = confettiCanvas.width / 2 + (Math.random() - 0.5) * 200;
        p.y = confettiCanvas.height * 0.3;
        p.vx = (Math.random() - 0.5) * 12;
        p.vy = -(Math.random() * 8 + 3);
        p.opacity = 1;
        p.rotation = Math.random() * 360;
      });
      animateConfetti();
    }, 5000);

    window.addEventListener('resize', () => {
      confettiCanvas.width = section.clientWidth;
      confettiCanvas.height = section.clientHeight;
    });
  }

  /* ----------------------------------------------------------
     6.  AUTO-REVEAL HERO — always visible on load
  ---------------------------------------------------------- */
  const heroContent = document.querySelector('.section--hero .section__content');
  if (heroContent) {
    setTimeout(() => heroContent.classList.add('revealed'), 300);
  }

});
