/* 住吉武道館 — 剣道・なぎなた 共通スクリプト (2026-12) */
(() => {
  const common = {
    ja: {
      logoMain: '住吉武道館',
      schedulePlace: '<strong>場所：</strong>住吉武道館　大阪市住吉区住吉2-9-89',
      scheduleStation: '<strong>最寄駅：</strong>南海本線「住吉大社駅」から徒歩5分',
      belongingsTitle: '持ち物',
      belonging2: '飲み物、タオル',
      belonging3: '替えのTシャツ（必要に応じて）',
      contactTitle: '体験・お問い合わせ',
      contactLead: '見学・体験のお申し込みやご質問は、下記よりお気軽にご連絡ください。',
      contactName: '住吉武道館',
      contactAddressBlock: '〒558-0045<br>大阪市住吉区住吉2-9-89',
      telLabel: 'お電話',
      emailLabel: 'メール',
      officialSiteLabel: '公式HP',
      hoursLabel: '営業時間',
      hoursText: '9:00〜20:00（月〜土）<br>9:00〜17:00（日・祝）<br>毎週火曜日休館日',
      ctaTrial: '見学・体験を申し込む',
      ctaSchedule: '稽古日を見る',
      factDayLabel: '稽古日',
      factDay: '毎週土曜日',
      factAccessLabel: 'アクセス',
      factAccess: '住吉大社駅から',
      factWalk: '徒歩5分',
      dialDay: '土',
      mapLink: '地図で場所を見る',
      siblingKicker: '同じ住吉武道館で',
      dockTel: '電話する',
      dockTrial: '見学・体験',
      seal: '初心者<br>歓迎',
      ctaAsk: '料金について問い合わせる'
    },
    en: {
      logoMain: 'Sumiyoshi Budokan',
      schedulePlace: '<strong>Place:</strong> Sumiyoshi Budokan, 2-9-89 Sumiyoshi, Sumiyoshi-ku, Osaka',
      scheduleStation: '<strong>Nearest station:</strong> 5-minute walk from Sumiyoshi Taisha Station on the Nankai Main Line',
      belongingsTitle: 'What to Bring',
      belonging2: 'Drink and towel',
      belonging3: 'Spare T-shirt, if needed',
      contactTitle: 'Trial & Contact',
      contactLead: 'For trial lessons, visits, or questions, please contact us using the information below.',
      contactName: 'Sumiyoshi Budokan',
      contactAddressBlock: '2-9-89 Sumiyoshi, Sumiyoshi-ku, Osaka 558-0045',
      telLabel: 'Phone',
      emailLabel: 'Email',
      officialSiteLabel: 'Official Website',
      hoursLabel: 'Hours',
      hoursText: '9:00-20:00 (Mon-Sat)<br>9:00-17:00 (Sun and holidays)<br>Closed every Tuesday',
      ctaTrial: 'Book a visit or trial',
      ctaSchedule: 'See the schedule',
      factDayLabel: 'Practice',
      factDay: 'Every Saturday',
      factAccessLabel: 'Access',
      factAccess: 'From Sumiyoshi Taisha Sta.',
      factWalk: '5 min walk',
      dialDay: 'SAT',
      mapLink: 'Open in Maps',
      siblingKicker: 'Also at Sumiyoshi Budokan',
      dockTel: 'Call',
      dockTrial: 'Visit or trial',
      seal: 'Beginners welcome',
      ctaAsk: 'Ask about fees'
    }
  };

  const translations = {
    kendo: {
      ja: {
        title: '住吉武道館｜大人の剣道教室',
        navAbout: '教室について',
        navFeatures: '教室の特徴',
        navSchedule: '稽古日・場所',
        navPricing: '料金',
        navContact: '体験・お問い合わせ',
        heroEyebrow: '住吉武道館 ・ 剣道',
        heroTitle: '大人の|剣道教室',
        heroTagline: '大人のための、心と体を整える剣道。',
        heroText: '休日のリフレッシュや、しばらく離れていた方の再開にも。<br>住吉の静かな空間で、あらためて自分と向き合う時間を過ごしてみませんか。',
        heroImageAlt: '住吉武道館 大人の剣道教室の集合写真',
        factFeeLabel: '月謝',
        factFee: '円／月（税込）',
        aboutTitle: '教室について',
        aboutLead: '一人ひとりの目的や体力に合わせて、無理のないペースで稽古を行います。<br>剣道を通して、姿勢・呼吸・心の持ち方を少しずつ整えていくことを大切にしています。',
        pillar1: '姿勢',
        pillar2: '呼吸',
        pillar3: '心',
        featuresTitle: '教室の特徴',
        badge1: '初心者歓迎',
        badge2: '幅広い年代が参加',
        badge3: '再開の方も歓迎',
        featuresLead: 'それぞれの経験や状態に応じて、内容を調整しながら指導を行います。<br>初めての方も、安心してご参加いただけます。',
        scheduleTitle: '稽古日時・場所',
        scheduleDate: '<strong>日時：</strong>毎週土曜日 11:30〜13:00',
        belonging1: '剣道着・袴（お持ちの方）',
        belonging4: '防具一式（お持ちの方のみ）',
        pricingTitle: '料金のご案内',
        priceLabel: '月額',
        priceUnit: '円',
        pricingLead: '月額4,400円（税込）',
        pricingNote: '※入会金、保険料、防具購入の目安などは、お問い合わせ時にご案内いたします。',
        relatedLink: '子供と大人のなぎなた教室はこちら',
        siblingMeta: '毎週土曜日 13:00〜15:00',
        footerText: '住吉武道館 大人の剣道教室. All rights reserved.',
        ticker: ['初心者歓迎', '幅広い年代が参加', '再開の方も歓迎', '毎週土曜日 11:30–13:00', '住吉大社駅から徒歩5分']
      },
      en: {
        title: 'Sumiyoshi Budokan | Adult Kendo Class',
        navAbout: 'About',
        navFeatures: 'Features',
        navSchedule: 'Schedule & Place',
        navPricing: 'Fees',
        navContact: 'Trial & Contact',
        heroEyebrow: 'Sumiyoshi Budokan · Kendo',
        heroTitle: 'Adult Kendo Class',
        heroTagline: 'Kendo for adults, to steady both body and mind.',
        heroText: 'A class for refreshing your weekend or returning to kendo after time away.<br>Spend time facing yourself again in the calm atmosphere of Sumiyoshi.',
        heroImageAlt: 'Group photo of Sumiyoshi Budokan adult kendo class',
        factFeeLabel: 'Monthly fee',
        factFee: ' yen / month (tax incl.)',
        aboutTitle: 'About',
        aboutLead: 'Practice is adjusted to each person’s goals and physical condition at a comfortable pace.<br>Through kendo, we value gradually developing posture, breathing, and a steady mindset.',
        pillar1: 'Posture',
        pillar2: 'Breathing',
        pillar3: 'Mindset',
        featuresTitle: 'Class Features',
        badge1: 'Beginners welcome',
        badge2: 'A wide range of ages',
        badge3: 'Returning practitioners welcome',
        featuresLead: 'Instruction is adjusted according to each participant’s experience and condition.<br>First-time participants can join with confidence.',
        scheduleTitle: 'Schedule & Place',
        scheduleDate: '<strong>Date:</strong> Every Saturday, 11:30-13:00',
        belonging1: 'Kendogi and hakama, if you have them',
        belonging4: 'Armor set, only if you have one',
        pricingTitle: 'Fees',
        priceLabel: 'Monthly',
        priceUnit: 'yen',
        pricingLead: '4,400 yen per month, tax included',
        pricingNote: 'Enrollment fees, insurance fees, and estimated equipment costs will be explained when you contact us.',
        relatedLink: 'Naginata Classes for Children and Adults',
        siblingMeta: 'Every Saturday, 13:00-15:00',
        footerText: 'Sumiyoshi Budokan Adult Kendo Class. All rights reserved.',
        ticker: ['Beginners welcome', 'A wide range of ages', 'Returning practitioners welcome', 'Every Saturday 11:30–13:00', '5 min from Sumiyoshi Taisha Sta.']
      }
    },
    naginata: {
      ja: {
        title: '住吉武道館｜子供と大人のなぎなた教室',
        navAbout: 'なぎなたの魅力',
        navSchedule: '稽古日時',
        navPricing: '受講料',
        navFeatures: '講師プロフィール',
        navContact: '体験・お問い合わせ',
        heroEyebrow: '住吉武道館 ・ なぎなた',
        heroTitle: '子供と大人の|なぎなた教室',
        heroTagline: '凛とした美しい技を身につける、親しみやすい武道。',
        heroText: 'なぎなたの魅力は、凛とした美しい技を身につけ、その美しい技は人の心に感動を与えます。<br>相手に対する礼儀や思いやりを養い、男女を問わず親しめる武道です。',
        heroImageAlt: '住吉武道館 子供と大人のなぎなた教室の集合写真',
        factFeeLabel: '受講料',
        factFee: '円〜',
        aboutTitle: 'なぎなたの魅力',
        aboutLead: 'なぎなたは、相手に対する礼儀や思いやりを養い、男女を問わずできる親しみやすい武道です。<br>初めての方でも大丈夫ですので、ぜひ体験にお越しください。',
        pillar1: '礼儀',
        pillar2: '思いやり',
        pillar3: '美しい技',
        scheduleTitle: '稽古日時',
        scheduleDate: '<strong>日時：</strong>毎週土曜日 13:00〜15:00',
        belonging1: '稽古着・袴（お持ちの方）',
        belonging4: 'なぎなた、防具一式（お持ちの方のみ）',
        pricingTitle: '受講料',
        tierKids: '小学生〜高校生',
        tierAdults: '大学生〜一般',
        priceUnit: '円',
        pricing1: '<strong>5,500円</strong>（小学生〜高校生／男女）',
        pricing2: '<strong>6,000円</strong>（大学生〜一般／男女）',
        featuresTitle: '講師プロフィール',
        featuresLead: '（公財）全日本なぎなた連盟<br>高田まりこ（教士） （公財）日本体育協会公認コーチ4',
        profileOrg: '（公財）全日本なぎなた連盟',
        profileName: '高田まりこ',
        profileRank: '教士',
        profileCert: '（公財）日本体育協会公認コーチ4',
        titleAll: '全日本なぎなた選手権大会 優勝',
        titleWest: '西日本なぎなた選手権大会 優勝',
        titleTimes: '回',
        profile1: '（元）近畿大学附属高等学校（非常勤講師）',
        profile2: '（元）初芝学園橋本中学校高等学校（非常勤講師）',
        profile3: '（元）大阪市立修道館（教室講師）',
        profile4: '全日本なぎなた選手権大会 2回優勝',
        profile5: '西日本なぎなた選手権大会 2回優勝',
        profile6: '秩父宮記念大阪府体育振興会表彰',
        profile7: '日本スポーツ賞受賞',
        profile8: '（公財）JOC日本オリンピック委員会優秀選手育成奨励賞 2回受賞',
        profile9: '（公財）JOC日本オリンピック委員会 創立100周年記念表彰',
        profile10: '（公財）日本体育協会公認スポーツ指導者表彰',
        profile11: '大阪府優秀スポーツ選手賞受賞 2回',
        profile12: '世界なぎなた選手権大会審判員',
        relatedLink: '大人の剣道教室はこちら',
        siblingMeta: '毎週土曜日 11:30〜13:00',
        footerText: '住吉武道館 子供と大人のなぎなた教室. All rights reserved.',
        ticker: ['子供と大人のなぎなた教室', '男女を問わず親しめる武道', '初めての方でも大丈夫', '毎週土曜日 13:00–15:00', '住吉大社駅から徒歩5分']
      },
      en: {
        title: 'Sumiyoshi Budokan | Naginata Classes for Children and Adults',
        navAbout: 'About Naginata',
        navSchedule: 'Schedule',
        navPricing: 'Fees',
        navFeatures: 'Instructor',
        navContact: 'Trial & Contact',
        heroEyebrow: 'Sumiyoshi Budokan · Naginata',
        heroTitle: 'Naginata Classes for Children and Adults',
        heroTagline: 'A welcoming martial art for graceful, disciplined movement.',
        heroText: 'Naginata helps students develop graceful technique, courtesy, and consideration for others.<br>It is an approachable martial art for all genders and experience levels.',
        heroImageAlt: 'Group photo of Sumiyoshi Budokan naginata class for children and adults',
        factFeeLabel: 'Fees',
        factFee: ' yen and up',
        aboutTitle: 'About Naginata',
        aboutLead: 'Naginata is an approachable martial art that cultivates courtesy and respect for others.<br>Beginners are welcome, so please feel free to come for a trial lesson.',
        pillar1: 'Courtesy',
        pillar2: 'Consideration',
        pillar3: 'Graceful technique',
        scheduleTitle: 'Schedule',
        scheduleDate: '<strong>Date:</strong> Every Saturday, 13:00-15:00',
        belonging1: 'Keikogi and hakama, if you have them',
        belonging4: 'Naginata and armor set, only if you have them',
        pricingTitle: 'Fees',
        tierKids: 'Elementary to high school',
        tierAdults: 'University students and adults',
        priceUnit: 'yen',
        pricing1: '<strong>5,500 yen</strong> (elementary school to high school students / all genders)',
        pricing2: '<strong>6,000 yen</strong> (university students and adults / all genders)',
        featuresTitle: 'Instructor Profile',
        featuresLead: 'All Japan Naginata Federation<br>Mariko Takada (Kyoshi), Japan Sport Association Certified Coach 4',
        profileOrg: 'All Japan Naginata Federation',
        profileName: 'Mariko Takada',
        profileRank: 'Kyoshi',
        profileCert: 'Japan Sport Association Certified Coach 4',
        titleAll: 'All Japan Naginata Championship, champion',
        titleWest: 'West Japan Naginata Championship, champion',
        titleTimes: 'x',
        profile1: 'Former part-time instructor, Kindai University High School',
        profile2: 'Former part-time instructor, Hatsushiba Gakuen Hashimoto Junior and Senior High School',
        profile3: 'Former class instructor, Osaka Municipal Shudokan',
        profile4: 'All Japan Naginata Championship, 2-time champion',
        profile5: 'West Japan Naginata Championship, 2-time champion',
        profile6: 'Chichibunomiya Memorial Osaka Sports Promotion Award',
        profile7: 'Japan Sports Award recipient',
        profile8: 'JOC Japanese Olympic Committee Excellent Athlete Development Encouragement Award, 2-time recipient',
        profile9: 'JOC Japanese Olympic Committee 100th Anniversary Commemorative Award',
        profile10: 'Japan Sport Association Certified Sports Instructor Award',
        profile11: 'Osaka Prefecture Excellent Athlete Award, 2-time recipient',
        profile12: 'Judge, World Naginata Championship',
        relatedLink: 'Adult Kendo Class',
        siblingMeta: 'Every Saturday, 11:30-13:00',
        footerText: 'Sumiyoshi Budokan Naginata Classes for Children and Adults. All rights reserved.',
        ticker: ['Naginata for children and adults', 'For all genders', 'Beginners welcome', 'Every Saturday 13:00–15:00', '5 min from Sumiyoshi Taisha Sta.']
      }
    }
  };

  const page = document.body.dataset.page === 'naginata' ? 'naginata' : 'kendo';
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuLabelEl = document.querySelector('.menu-toggle-label');
  const nav = document.getElementById('site-nav');
  const langToggle = document.querySelector('[data-lang-toggle]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = 'ja';
  try { lang = localStorage.getItem('sumiyoshiLanguage') === 'en' ? 'en' : 'ja'; } catch (e) { /* storage off */ }

  const dictFor = (l) => Object.assign({}, common[l], translations[page][l]);

  /* hero title: split into characters (or words in English) for the entrance */
  const splitTitle = () => {
    const h = document.querySelector('.hero-title');
    if (!h) return;
    const raw = h.textContent;
    const text = raw.replace(/\|/g, '');
    h.setAttribute('aria-label', text);
    const groups = lang === 'en' ? text.split(/\s+/) : raw.split('|');
    let i = 0;
    h.innerHTML = groups.map((g) => `<span class="grp" aria-hidden="true">${[...g].map((c) => `<span class="ch" style="--i:${i++}">${c}</span>`).join('')}</span>`).join(lang === 'en' ? ' ' : '');
  };

  const menuText = (open) => (lang === 'en' ? (open ? 'Close' : 'Menu') : (open ? '閉じる' : 'メニュー'));
  const menuAria = (open) => (lang === 'en' ? (open ? 'Close menu' : 'Open menu') : (open ? 'メニューを閉じる' : 'メニューを開く'));

  const applyLanguage = (l) => {
    lang = l;
    const dict = dictFor(l);
    document.documentElement.lang = l;
    document.title = dict.title;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(',').forEach((entry) => {
        const [attr, key] = entry.split(':');
        if (attr && key && dict[key]) el.setAttribute(attr, dict[key]);
      });
    });
    if (langToggle) {
      langToggle.textContent = l === 'ja' ? 'English' : '日本語';
      langToggle.setAttribute('aria-label', l === 'ja' ? 'Switch to English' : '日本語に切り替え');
    }
    const open = header.classList.contains('nav-open');
    if (menuLabelEl) menuLabelEl.textContent = menuText(open);
    if (menuToggle) menuToggle.setAttribute('aria-label', menuAria(open));
    splitTitle();
    const track = document.querySelector('.ticker-track');
    if (track && dict.ticker) {
      const run = dict.ticker.map((t) => `<span>${t}</span><i>${page === 'kendo' ? '剣' : '薙'}</i>`).join('');
      track.innerHTML = `<div class="ticker-run">${run}</div><div class="ticker-run">${run}</div>`;
    }
    try { localStorage.setItem('sumiyoshiLanguage', l); } catch (e) { /* storage off */ }
  };

  /* menu */
  const setMenu = (open) => {
    header.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-lock', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', menuAria(open));
    if (menuLabelEl) menuLabelEl.textContent = menuText(open);
  };
  menuToggle?.addEventListener('click', () => setMenu(!header.classList.contains('nav-open')));
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('nav-open')) { setMenu(false); menuToggle.focus(); } });

  langToggle?.addEventListener('click', () => {
    applyLanguage(lang === 'ja' ? 'en' : 'ja');
    requestAnimationFrame(() => document.body.classList.add('is-loaded'));
  });

  applyLanguage(lang);
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-loaded')));

  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  /* dial: ticks and the practice time as an arc on a 12-hour face */
  const polar = (deg, r) => {
    const a = (deg - 90) * Math.PI / 180;
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
  };
  document.querySelectorAll('.time-card').forEach((card) => {
    const ticks = card.querySelector('.dial-ticks');
    const arc = card.querySelector('.dial-arc');
    if (!ticks || !arc) return;
    let t = '';
    for (let i = 0; i < 60; i++) {
      const major = i % 5 === 0;
      const [x1, y1] = polar(i * 6, major ? 74 : 79);
      const [x2, y2] = polar(i * 6, 84);
      t += `<line ${major ? 'class="major" ' : ''}x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}"/>`;
    }
    ticks.innerHTML = t;
    const toDeg = (s) => { const [h, m] = s.split(':').map(Number); return ((h % 12) + m / 60) * 30; };
    const a0 = toDeg(card.dataset.start);
    let a1 = toDeg(card.dataset.end);
    if (a1 <= a0) a1 += 360;
    const R = 70, r = 44;
    const [ox0, oy0] = polar(a0, R), [ox1, oy1] = polar(a1, R);
    const [ix1, iy1] = polar(a1, r), [ix0, iy0] = polar(a0, r);
    const large = a1 - a0 > 180 ? 1 : 0;
    arc.setAttribute('d', `M${ox0} ${oy0} A${R} ${R} 0 ${large} 1 ${ox1} ${oy1} L${ix1} ${iy1} A${r} ${r} 0 ${large} 0 ${ix0} ${iy0}Z`);
  });

  /* reveal on scroll */
  const revealSel = '.watermark, .footer-logo, .photo-strip, .sec-head, .about-lead, .pillar, .feature, .feature-lead, .time-card, .belongings-section, .price-card, .tier, .profile-card, .title-card, .career li, .contact-lead, .contact-big, .contact-info, .sibling';
  const targets = [...document.querySelectorAll(revealSel)];
  targets.forEach((el) => {
    if (!el.matches('.sec-head, .watermark, .footer-logo, .photo-strip')) el.classList.add('reveal');
    const sibs = [...el.parentElement.children].filter((c) => c.matches(revealSel));
    const idx = Math.max(0, sibs.indexOf(el));
    el.style.setProperty('--d', `${Math.min(idx, 6) * 80}ms`);
  });
  let proxyMap = new Map();
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        (proxyMap.get(en.target) || en.target).classList.add('is-visible');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    // clip-path hides these from the observer, so watch their parent instead
    const proxies = new Map();
    targets.forEach((el) => {
      if (el.matches('.watermark, .footer-logo')) { proxies.set(el.parentElement, el); io.observe(el.parentElement); } else io.observe(el);
    });
    proxyMap = proxies;
  } else {
    targets.forEach((el) => el.classList.add('is-visible'));
  }

  /* scroll: header state, progress, hero parallax, current section, dock */
  const progress = document.querySelector('.progress');
  const dock = document.querySelector('.dock');
  const hero = document.getElementById('hero');
  const heroVisual = document.querySelector('.hero-visual');
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const darkZones = [...document.querySelectorAll('.band, .contact, .site-footer, footer')];
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('scrolled', y > 12);
    document.body.classList.toggle('past-hero', y > window.innerHeight * 0.6);
    const hb = header.offsetHeight || 64;
    header.classList.toggle('on-dark', y > 12 && darkZones.some((z) => { const r = z.getBoundingClientRect(); return r.top <= hb * 0.6 && r.bottom >= hb * 0.6; }));
    if (progress) progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (heroVisual && !reduce) {
      const hh = hero.offsetHeight || 1;
      heroVisual.style.setProperty('--sy', Math.min(1, Math.max(0, y / hh)).toFixed(3));
    }
    if (dock) {
      const contact = document.getElementById('contact');
      const nearContact = contact && contact.getBoundingClientRect().top < window.innerHeight * 0.6;
      dock.classList.toggle('show', y > window.innerHeight * 0.55 && !nearContact);
    }
    let current = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = s; });
    links.forEach((a) => a.classList.toggle('is-current', !!current && a.getAttribute('href') === `#${current.id}`));
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
})();
