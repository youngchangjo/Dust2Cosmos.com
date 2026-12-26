(() => {
  const themeButton = document.querySelector('.theme-toggle');
  const refreshThemeLabel = () => {
    const light = document.documentElement.dataset.theme === 'light';
    themeButton.textContent = light ? '다크 모드' : '라이트 모드';
    themeButton.setAttribute('aria-label', light ? '다크 모드로 변경' : '라이트 모드로 변경');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f1f5f9' : '#080d17';
  };
  themeButton.hidden = false;
  refreshThemeLabel();
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('kids-website-theme', theme); } catch { /* The theme still works when storage is unavailable. */ }
    refreshThemeLabel();
  });

  const plays = {
    earth: { kicker: '지구의 낮과 밤', title: '우리 집에 아침을 찾아줘.', description: '지구를 쓱 돌려 보세요. 같은 집이 햇빛을 만나면 낮, 빛을 벗어나면 밤이 돼요.', alt: '실제 앱의 낮과 밤 놀이. 3D 지구와 우리 집을 보며 낮으로, 밤으로 바꿀 수 있어요.' },
    moon: { kicker: '달의 여러 모습', title: '오늘은 어떤 달을 만날까?', description: '찾아달라는 달을 골라 보세요. 반달과 보름달을 만나고, 지구에서 보이는 달의 모습을 비교해요.', alt: '실제 앱의 달 모양 놀이. 반달과 보름달 등 여러 달의 모습 중에서 원하는 달을 찾을 수 있어요.' },
    saturn: { kicker: '토성 고리와 숨바꼭질', title: '고리 안으로, 한 걸음 더.', description: '하나의 판처럼 보이던 고리가 작은 조각으로 보여요. 조각을 따라가고, 위와 옆에서 다시 살펴봐요.', alt: '실제 앱의 토성 고리 놀이. 작은 조각으로 된 토성 고리를 위와 옆에서 보고 한 조각을 따라갈 수 있어요.' },
    scale: { kicker: '태양계 크기와 거리', title: '지구를 몇 개나 놓아야 할까?', description: '지구를 자처럼 놓고 태양과 목성의 너비를 재요. 크기와 거리를 따로 비교하며 태양계의 넓이를 발견해요.', alt: '실제 앱의 태양계 비교 놀이. 지구를 기준으로 태양과 목성의 너비를 비교하고 거리를 살펴볼 수 있어요.' }
  };
  const playImage = document.getElementById('play-image');
  const playTabs = [...document.querySelectorAll('[data-play]')];
  let currentPlay = 'earth';
  document.querySelector('.play-tabs').hidden = false;
  function selectPlay(tab, moveFocus = false) {
    currentPlay = tab.dataset.play;
    const content = plays[currentPlay];
    playTabs.forEach(button => {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    document.querySelector('.play-kicker').textContent = content.kicker;
    document.getElementById('play-title').textContent = content.title;
    document.getElementById('play-description').textContent = content.description;
    document.getElementById('play-panel').setAttribute('aria-labelledby', tab.id);
    playImage.src = `/kids/assets/play-${currentPlay}.webp`;
    playImage.alt = content.alt;
    if (moveFocus) tab.focus();
  }
  playTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectPlay(tab));
    tab.addEventListener('keydown', event => {
      const destinations = { ArrowRight: (index + 1) % playTabs.length, ArrowLeft: (index + playTabs.length - 1) % playTabs.length, Home: 0, End: playTabs.length - 1 };
      if (event.key in destinations) {
        event.preventDefault();
        selectPlay(playTabs[destinations[event.key]], true);
      }
    });
  });

  const cards = [...document.querySelectorAll('.story-card')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  document.querySelector('.filter-group').hidden = false;
  function filterStories(filter) {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    cards.forEach(card => { card.hidden = filter === 'starter' ? card.dataset.starter !== 'true' : filter === 'more' ? card.dataset.starter === 'true' : false; });
    document.getElementById('catalog-count').textContent = `${cards.filter(card => !card.hidden).length}가지 이야기`;
  }
  filters.forEach(button => button.addEventListener('click', () => filterStories(button.dataset.filter)));
  document.querySelector('[data-starter-link]').addEventListener('click', () => filterStories('starter'));

  const missions = {
    'kid-earth-day-night': '지구를 돌려 우리 집의 낮과 밤을 찾아요.',
    'kid-moon-phases': '찾아달라는 달을 고르고, 다른 달의 모습도 만나요.',
    'kid-solar-scale': '지구를 자처럼 놓고 태양과 목성의 너비를 비교해요.',
    'kid-earth-inside': '지진파가 지나가는 길을 따라 지구 속 단서를 찾아요.',
    'kid-mars-red': '화성의 붉은 먼지와 바위 속 색을 비교해요.',
    'kid-jupiter-storm': '목성의 구름과 폭풍이 움직이는 방향을 살펴봐요.',
    'kid-saturn-rings': '고리 조각을 따라가고, 위와 옆에서 모습을 비교해요.',
    'kid-sun-spots': '태양을 돌려 뒤에 숨은 까만 점을 찾고, 지구와 크기를 견주어요.',
    'kid-mercury-race': '수성과 지구를 함께 출발시켜 몇 바퀴를 도는지 세어요.',
    'kid-venus-clouds': '구름을 걷어 숨은 화산을 찾고, 전파로 지도를 그려요.',
    'kid-uranus-roll': '천왕성을 데굴데굴 굴리고 지구와 도는 모습을 비교해요.',
    'kid-neptune-wind': '풍선을 띄워 바람이 어디로 데려가는지 따라가요.',
    'kid-star-colors': '서로 다른 별의 색을 만나고 별빛 속 단서를 찾아요.',
    'kid-meteoroid': '공기를 만난 우주 돌에 어떤 변화가 생기는지 따라가요.',
    'kid-seasons': '햇빛의 각도와 그림자를 비교하며 계절의 변화를 만나요.',
    'kid-spacecraft': '움직이는 화성과 만날 자리를 찾아 우주선을 보내요.',
    'kid-dark-space': '멀리 떠난 빛이 도착하는 길을 따라가요.'
  };
  const dialog = document.getElementById('preview-dialog');
  let dialogOpener;
  function openPreview({ kicker, title, description, image, alt, mission, note, opener, screenshot = false }) {
    dialogOpener = opener;
    document.getElementById('dialog-kicker').textContent = kicker;
    document.getElementById('dialog-title').textContent = title;
    document.getElementById('dialog-description').textContent = description;
    const imageElement = document.getElementById('dialog-image');
    imageElement.src = image;
    imageElement.alt = alt;
    imageElement.width = screenshot ? 1334 : 720;
    imageElement.height = screenshot ? 750 : 480;
    document.getElementById('dialog-mission').textContent = mission;
    document.getElementById('dialog-note').textContent = note;
    document.body.classList.add('dialog-open');
    dialog.showModal();
  }
  cards.forEach(card => {
    const trigger = card.querySelector('.story-button');
    trigger.addEventListener('click', () => openPreview({
      kicker: card.dataset.starter === 'true' ? '첫 만남 · 앱에서 무료로 만나는 이야기' : '더 깊은 탐험 · 시즌 1 이야기',
      title: card.querySelector('h3').textContent,
      description: card.dataset.description,
      image: card.querySelector('img').getAttribute('src'),
      alt: card.querySelector('img').alt,
      mission: `앱에서는 이렇게 놀아요. ${missions[card.dataset.episode]}`,
      note: '이 그림은 이야기 표지입니다. 앱은 현재 출시 준비 중이며, 이 창은 콘텐츠 소개입니다.',
      opener: trigger
    }));
    trigger.setAttribute('aria-haspopup', 'dialog');
  });
  const expand = document.getElementById('expand-play');
  expand.hidden = false;
  expand.addEventListener('click', () => {
    const content = plays[currentPlay];
    openPreview({ kicker: '직접 놀이 · 실제 앱 화면', title: content.title, description: content.description, image: playImage.getAttribute('src'), alt: content.alt, mission: '이야기로 만난 장면을 직접 움직이고, 다시 놀고, 이야기로 돌아갈 수 있어요.', note: '출시 준비 중인 앱의 실제 화면입니다.', opener: expand, screenshot: true });
  });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); dialogOpener?.focus(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });


  const menu = document.querySelector('.mobile-menu');
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
  menu.addEventListener('keydown', event => { if (event.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); } });
  function openLinkedDetails() {
    const id = window.location.hash.slice(1);
    if (id === 'credits' || id === 'website-privacy') document.getElementById(id).open = true;
  }
  window.addEventListener('hashchange', openLinkedDetails);
  openLinkedDetails();

  // Content stays visible without JS or observers. Motion only introduces an
  // arriving section, never hides an offscreen reading or keyboard target.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealing');
        observer.unobserve(entry.target);
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    window.addEventListener('pagehide', () => observer.disconnect(), { once: true });
  }
})();
