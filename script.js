const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
    function animateRing() { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(animateRing); }
    animateRing();
    document.querySelectorAll('a,button,.service-card,.testimonial-card,.why-stat-box').forEach(el => {
      el.addEventListener('mouseenter', () => { ring.style.width = '60px'; ring.style.height = '60px'; ring.style.borderColor = 'rgba(30,144,255,0.8)'; });
      el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderColor = 'rgba(30,144,255,0.5)'; });
    });
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));
    const safetySlider = document.getElementById('safetySlider');
    const imgAfter = safetySlider.querySelector('.img-after');
    const sliderHandle = document.getElementById('sliderHandle');
    const labelBefore = safetySlider.querySelector('.label-before');
    const labelAfter = safetySlider.querySelector('.label-after');
    const calloutLegal = document.getElementById('callout-legal');
    const calloutNew = document.getElementById('callout-new');
    const safetyAlert = document.getElementById('safetyAlert');

    function updateSlider(x) {
      const rect = safetySlider.getBoundingClientRect();
      let position = ((x - rect.left) / rect.width) * 100;
      position = Math.max(0, Math.min(100, position));

      imgAfter.style.clipPath = `inset(0 0 0 ${position}%)`;
      sliderHandle.style.left = `${position}%`;

      // Dynamic labels
      labelBefore.style.opacity = position < 15 ? '0' : '1';
      labelAfter.style.opacity = position > 85 ? '0' : '1';

      // Technical Callouts Logic
      if (position > 40) {
        calloutLegal.classList.add('visible');
      } else {
        calloutLegal.classList.remove('visible');
      }

      if (position < 60) {
        calloutNew.classList.add('visible');
      } else {
        calloutNew.classList.remove('visible');
      }

      // Safety Alert Trigger
      if (position > 50) {
        safetyAlert.classList.add('visible');
        safetySlider.style.boxShadow = '0 40px 100px rgba(255, 59, 59, 0.15)';
      } else {
        safetyAlert.classList.remove('visible');
        safetySlider.style.boxShadow = '0 40px 100px rgba(0, 0, 0, 0.8)';
      }
    }

    safetySlider.addEventListener('mousemove', e => updateSlider(e.clientX));
    safetySlider.addEventListener('touchmove', e => updateSlider(e.touches[0].clientX));

    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }); }, { threshold: 0.12 });
    reveals.forEach(r => observer.observe(r));