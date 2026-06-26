
  const TOTAL = 6;

  // Safari fix for viewport
  function setViewport() {
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport && /iPhone|iPad|iPod/.test(navigator.userAgent)) {
      // Prevent zoom on input focus
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover, maximum-scale=1.0, user-scalable=no');
      
      // Re-enable zoom after focus
      document.addEventListener('blur', function(e) {
        if (e.target.matches('input, textarea, select')) {
          viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover, maximum-scale=5.0, user-scalable=yes');
        }
      }, true);
    }
  }

  function getSelected(groupId) {
    const btns = document.querySelectorAll(`#${groupId} .option-btn.selected`);
    return [...btns].map(b => b.textContent.trim()).join('، ') || '—';
  }

  function selectOne(el, groupId) {
    document.querySelectorAll(`#${groupId} .option-btn`).forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
  }

  function selectMulti(el) {
    el.classList.toggle('selected');
  }

  function goTo(idx) {
    document.querySelectorAll('.section').forEach((s, i) => s.classList.toggle('active', i === idx));
    document.querySelectorAll('.step-dot').forEach((d, i) => {
      d.classList.remove('active', 'done');
      if (i === idx) d.classList.add('active');
      else if (i < idx) d.classList.add('done');
    });
    document.getElementById('progressFill').style.width = ((idx + 1) / TOTAL * 100) + '%';
    document.getElementById('progressLabel').textContent = `خطوة ${idx + 1} من ${TOTAL}`;
    
    // Blur any focused element before scrolling
    document.activeElement.blur();
    
    // Scroll smoothly to top (Safari compatible)
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }

  function goNext(cur) { 
    // All fields are optional - just move to next section
    goTo(cur + 1);
  }
  
  function goPrev(cur) { goTo(cur - 1); }

  function v(id) { const el = document.getElementById(id); return el ? el.value.trim() || '—' : '—'; }

  function submitForm() {
    const chronic = getSelected('chronic-group');
    const msg = [
      '📋 *استمارة عميل جديد*',
      '━━━━━━━━━━━━━━━━━━',
      `👤 الاسم: ${v('name')}`,
      `🎂 العمر: ${v('age')}`,
      `📏 الطول: ${v('height')} سم`,
      `⚖️ الوزن الحالي: ${v('weight_current')} كجم`,
      `🎯 الوزن المستهدف: ${v('weight_target')} كجم`,
      `📱 رقم التواصل: ${v('phone')}`,
      `📅 تاريخ البدء: ${v('start_date')}`,
      `📋 نوع النظام: ${getSelected('plan-group')}`,
      '━━━━━━━━━━━━━━━━━━',
      `🎯 الهدف: ${getSelected('goal-group')}`,
      `⏱ المدة: ${getSelected('duration-group')}`,
      `💪 الخبرة: ${getSelected('exp-group')}`,
      '━━━━━━━━━━━━━━━━━━',
      `🚶 خطوات يومية: ${v('steps')}`,
      `💼 طبيعة العمل: ${getSelected('work-group')}`,
      `😴 ساعات النوم: ${v('sleep')}`,
      `💧 المياه: ${v('water')} لتر`,
      `🚬 التدخين: ${getSelected('smoke-group')}`,
      '━━━━━━━━━━━━━━━━━━',
      `🏥 إصابات سابقة: ${v('injuries')}`,
      `🦴 مشاكل مفاصل: ${v('joints')}`,
      `💊 أمراض مزمنة: ${chronic}`,
      `💊 أدوية: ${v('medications')}`,
      `🥗 حساسية: ${v('allergies')}`,
      `🫃 هضم: ${getSelected('digest-group')}`,
      `😴 جودة النوم: ${v('sleep_quality')}`,
      `😰 التوتر: ${getSelected('stress-group')}`,
      '━━━━━━━━━━━━━━━━━━',
      `📏 *القياسات:*`,
      `الوزن: ${v('m_weight')} | الخصر: ${v('m_waist')} | الصدر: ${v('m_chest')}`,
      `الذراع: ${v('m_arm')} | الفخذ: ${v('m_thigh')} | الأرداف: ${v('m_hips')}`,
      '━━━━━━━━━━━━━━━━━━',
      `📝 ملاحظات: ${v('notes')}`,
      '',
      '_تم الإرسال عبر استمارة كابتن طارق يسري_'
    ].join('\n');

    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.querySelector('.progress-wrap').style.display = 'none';
    document.getElementById('successScreen').classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      window.open(`https://wa.me/201125710269?text=${encodeURIComponent(msg)}`, '_blank');
    }, 800);
  }

  // Initialize the form on load
  window.addEventListener('load', function() {
    setViewport();
    goTo(0);
  });
