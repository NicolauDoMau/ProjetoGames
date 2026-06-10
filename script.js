

'use strict';



const STEAM = id => ({
  header:  `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/header.jpg`,
  hero:    `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/library_hero.jpg`,
  capsule: `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/capsule_616x353.jpg`,
 ss: (n) => `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/ss_${n}.jpg`
});

const GAMES = [
  {
    id: 1,
    title: "Elden Ring",
    category: "RPG",
    steamId: 1245620,
    image:  STEAM(1245620).header,
    banner: STEAM(1245620).hero,
    description: "Um RPG de ação em mundo aberto desenvolvido pela FromSoftware e George R. R. Martin. Explore as Terras Intermédias e enfrente desafios épicos.",
    fullDescription: "Elden Ring é uma das experiências mais recompensadoras do gênero RPG de ação. Com um vasto mundo aberto, história construída em parceria com George R. R. Martin e combates desafiadores que definiram uma geração. Cada inimigo vencido, cada área explorada, traz uma sensação única de conquista.",
    gallery: [
      STEAM(1245620).capsule,
      STEAM(1245620).header,
      STEAM(1245620).capsule
    ],
    requirements: {
      "SO": "Windows 10/11 64-bit",
      "Processador": "Intel i5-8600K",
      "Memória": "12 GB RAM",
      "Placa de Vídeo": "GTX 1070 8GB",
      "Armazenamento": "60 GB"
    },
    featured: true
  },
  {
    id: 2,
    title: "Cyberpunk 2077",
    category: "Ação",
    steamId: 1091500,
    image:  STEAM(1091500).header,
    banner: STEAM(1091500).hero,
    description: "RPG de ação em mundo aberto ambientado na megalópole Night City, repleta de personagens, missões e histórias.",
    fullDescription: "Cyberpunk 2077 coloca você em V, um mercenário em busca de um implante único — a chave para a imortalidade. Com uma narrativa profunda, visual cinematográfico e liberdade de escolha, Night City é uma das cidades mais detalhadas já criadas em videogames.",
    gallery: [
      STEAM(1091500).capsule,
      STEAM(1091500).header,
      STEAM(1091500).capsule
    ],
    requirements: {
      "SO": "Windows 10/11 64-bit",
      "Processador": "Intel i7-6700K",
      "Memória": "12 GB RAM",
      "Placa de Vídeo": "RTX 2060 SUPER",
      "Armazenamento": "70 GB SSD"
    },
    featured: true
  },
  {
    id: 3,
    title: "God of War: Ragnarök",
    category: "Ação",
    steamId: 2322010,
    image:  STEAM(2322010).header,
    banner: STEAM(2322010).hero,
    description: "Kratos e Atreus enfrentam o apocalipse nórdico numa aventura épica de pai e filho pelos Nove Reinos.",
    fullDescription: "A continuação de God of War (2018) eleva a barra narrativa e de jogabilidade. A jornada de Kratos e Atreus pelos Nove Reinos é repleta de momentos emocionantes, batalhas grandiosas e uma das histórias mais tocantes dos jogos modernos.",
    gallery: [
      STEAM(2322010).capsule,
      STEAM(2322010).header,
      STEAM(2322010).capsule
    ],
    requirements: {
      "SO": "Windows 10 64-bit",
      "Processador": "Intel i5-6600K",
      "Memória": "8 GB RAM",
      "Placa de Vídeo": "GTX 1060 6GB",
      "Armazenamento": "190 GB"
    },
    featured: true
  },
  {
    id: 4,
    title: "The Witcher 3",
    category: "RPG",
    steamId: 292030,
    image:  STEAM(292030).header,
    banner: STEAM(292030).hero,
    description: "Um RPG premiado com mundo aberto massivo, escolhas morais complexas e uma narrativa profunda.",
    fullDescription: "The Witcher 3: Wild Hunt é amplamente considerado um dos melhores RPGs já criados. Como Geralt de Rívia, você percorre um mundo devastado pela guerra em busca de Ciri. Cada decisão tem peso e consequência real.",
    gallery: [
      STEAM(292030).capsule,
      STEAM(292030).header,
      STEAM(292030).capsule
    ],
    requirements: {
      "SO": "Windows 7/8/10 64-bit",
      "Processador": "Intel i5-2500K",
      "Memória": "8 GB RAM",
      "Placa de Vídeo": "GTX 770",
      "Armazenamento": "50 GB"
    },
    featured: false
  },
  {
    id: 5,
    title: "Forza Horizon 5",
    category: "Corrida",
    steamId: 1551360,
    image:  STEAM(1551360).header,
    banner: STEAM(1551360).hero,
    description: "O melhor de Forza no México. Centenas de carros, paisagens deslumbrantes e corridas abertas.",
    fullDescription: "Forza Horizon 5 leva o festival de corridas para o México, com biomas incríveis como vulcões, selvas e praias. Com mais de 500 carros licenciados e eventos variados, é a experiência de corrida em mundo aberto mais completa do mercado.",
    gallery: [
      STEAM(1551360).capsule,
      STEAM(1551360).header,
      STEAM(1551360).capsule
    ],
    requirements: {
      "SO": "Windows 10 64-bit",
      "Processador": "Intel i5-8400",
      "Memória": "16 GB RAM",
      "Placa de Vídeo": "RTX 2070",
      "Armazenamento": "110 GB SSD"
    },
    featured: false
  },
  {
    id: 6,
    title: "Resident Evil Village",
    category: "Terror",
    steamId: 1196590,
    image:  STEAM(1196590).header,
    banner: STEAM(1196590).hero,
    description: "Sobreviva na vila amaldiçoada cheia de criaturas horripilantes numa aventura de terror e ação.",
    fullDescription: "Resident Evil Village continua a história de Ethan Winters num vilarejo europeu dominado por criaturas sobrenaturais. Atmosfera opressiva, design de som impecável e batalhas de boss memoráveis tornam este um dos melhores da franquia.",
    gallery: [
      STEAM(1196590).capsule,
      STEAM(1196590).header,
      STEAM(1196590).capsule
    ],
    requirements: {
      "SO": "Windows 10 64-bit",
      "Processador": "Intel i5-8600",
      "Memória": "8 GB RAM",
      "Placa de Vídeo": "RX 5700",
      "Armazenamento": "50 GB"
    },
    featured: false
  },
  {
    id: 7,
    title: "Age of Empires IV",
    category: "Estratégia",
    steamId: 1466860,
    image:  STEAM(1466860).header,
    banner: STEAM(1466860).hero,
    description: "O clássico da estratégia em tempo real retorna com gráficos modernos e 8 civilizações únicas.",
    fullDescription: "Age of Empires IV traz de volta toda a profundidade estratégica da série clássica com uma produção moderna impecável. Com campanhas históricas documentadas em vídeo real e multiplayer competitivo, é essencial para fãs de RTS.",
    gallery: [
      STEAM(1466860).capsule,
      STEAM(1466860).header,
      STEAM(1466860).capsule
    ],
    requirements: {
      "SO": "Windows 10 64-bit",
      "Processador": "Intel i5-6500",
      "Memória": "8 GB RAM",
      "Placa de Vídeo": "GTX 970",
      "Armazenamento": "50 GB"
    },
    featured: false
  },
  {
    id: 8,
    title: "Halo Infinite",
    category: "Multiplayer",
    steamId: 1240440,
    image:  STEAM(1240440).header,
    banner: STEAM(1240440).hero,
    description: "O Master Chief retorna numa campanha épica com multiplayer free-to-play. Ação clássica da franquia Halo.",
    fullDescription: "Halo Infinite reimagina a franquia com uma campanha de mundo semi-aberto e um multiplayer gratuito cheio de conteúdo. A jogabilidade fluida, as armas icônicas e o modo Battle Royale mantêm a série no topo dos shooters competitivos.",
    gallery: [
      STEAM(1240440).capsule,
      STEAM(1240440).header,
      STEAM(1240440).capsule
    ],
    requirements: {
      "SO": "Windows 10 64-bit",
      "Processador": "Intel i5-4440",
      "Memória": "8 GB RAM",
      "Placa de Vídeo": "GTX 1050 Ti",
      "Armazenamento": "50 GB"
    },
    featured: true
  }
];

const CATEGORIES = [
  { name: "Ação",       icon: "⚔️" },
  { name: "RPG",        icon: "🧙" },
  { name: "Corrida",    icon: "🏎️" },
  { name: "Terror",     icon: "👁️" },
  { name: "Estratégia", icon: "🗺️" },
  { name: "Multiplayer",icon: "🎮" },
];

const PLACEHOLDER = title =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='460' height='215'%3E%3Crect fill='%231e1e2e' width='460' height='215'/%3E%3Ctext fill='%238B5CF6' font-family='sans-serif' font-size='15' font-weight='bold' x='50%25' y='45%25' text-anchor='middle'%3E${encodeURIComponent(title || 'MicaGames')}%3C/text%3E%3Ctext fill='%23555' font-family='sans-serif' font-size='12' x='50%25' y='60%25' text-anchor='middle'%3EImagem não disponível%3C/text%3E%3C/svg%3E`;

function imgSrc(path, title) {
  return path || PLACEHOLDER(title);
}

function imgWithFallback(src, title) {
  return `onerror="this.onerror=null;this.src='${PLACEHOLDER(title)}'"`;
}

function countByCategory(cat) {
  return GAMES.filter(g => g.category === cat).length;
}

const header       = document.getElementById('header');
const hamburger    = document.getElementById('hamburger');
const nav          = document.getElementById('nav');
const searchToggle = document.getElementById('searchToggle');
const searchInput  = document.getElementById('searchInput');
const searchResults= document.getElementById('searchResults');

window.addEventListener('scroll', () => {
  header.classList.toggle('header--scrolled', window.scrollY > 40);
});

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  nav.classList.toggle('mobile-open', isOpen);
});

nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('mobile-open');
  });
});

const sections = ['home','featured','categories','about'];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      nav.querySelectorAll('.nav__link').forEach(l => l.classList.remove('active'));
      const active = nav.querySelector(`[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });

searchToggle.addEventListener('click', () => {
  searchInput.classList.toggle('open');
  if (searchInput.classList.contains('open')) { searchInput.focus(); }
  else { searchInput.value = ''; searchResults.classList.remove('show'); }
});

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 2) { searchResults.classList.remove('show'); return; }
  const matches = GAMES.filter(g => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q));
  if (!matches.length) {
    searchResults.innerHTML = '<div class="search-result-item"><div class="search-result-item__info"><span class="search-result-item__name">Nenhum resultado</span></div></div>';
  } else {
    searchResults.innerHTML = matches.map(g => `
      <div class="search-result-item" data-id="${g.id}" tabindex="0" role="button">
        <img src="${g.image}" alt="${g.title}" loading="lazy" ${imgWithFallback(g.image, g.title)} />
        <div class="search-result-item__info">
          <span class="search-result-item__name">${g.title}</span>
          <span class="search-result-item__cat">${g.category}</span>
        </div>
      </div>`).join('');
    searchResults.querySelectorAll('.search-result-item[data-id]').forEach(item => {
      item.addEventListener('click', () => {
        const game = GAMES.find(g => g.id === +item.dataset.id);
        if (game) openModal(game);
        searchResults.classList.remove('show');
        searchInput.classList.remove('open');
        searchInput.value = '';
      });
    });
  }
  searchResults.classList.add('show');
});

document.addEventListener('click', e => {
  if (!e.target.closest('#searchBox') && !e.target.closest('.search-results'))
    searchResults.classList.remove('show');
});

const featuredGames = GAMES.filter(g => g.featured);
let heroIndex = 0, heroTimer = null;
const heroBg       = document.getElementById('heroBg');
const heroTitle    = document.getElementById('heroTitle');
const heroDesc     = document.getElementById('heroDesc');
const heroCategory = document.getElementById('heroCategory');
const heroBtn      = document.getElementById('heroBtn');
const heroThumbs   = document.getElementById('heroThumbs');

function setHero(index) {
  heroIndex = index;
  const g = featuredGames[index];
  if (!g) return;
  heroBg.style.opacity = '0';
  setTimeout(() => {
    heroBg.style.backgroundImage = `url('${g.banner}')`;
    heroBg.style.opacity = '1';
  }, 200);
  heroCategory.textContent = g.category;
  heroTitle.textContent    = g.title;
  heroDesc.textContent     = g.description;
  heroBtn.onclick = () => openModal(g);
  heroThumbs.querySelectorAll('.hero__thumb').forEach((t, i) => t.classList.toggle('active', i === index));
}

function buildHeroThumbs() {
  heroThumbs.innerHTML = featuredGames.map((g, i) => `
    <div class="hero__thumb${i === 0 ? ' active' : ''}" data-index="${i}" role="button" tabindex="0" aria-label="${g.title}">
      <img src="${g.image}" alt="${g.title}" loading="lazy" ${imgWithFallback(g.image, g.title)} />
    </div>`).join('');
  heroThumbs.querySelectorAll('.hero__thumb').forEach(thumb => {
    thumb.addEventListener('click', () => { clearInterval(heroTimer); setHero(+thumb.dataset.index); startHeroTimer(); });
  });
}

function startHeroTimer() {
  heroTimer = setInterval(() => setHero((heroIndex + 1) % featuredGames.length), 6000);
}

buildHeroThumbs(); setHero(0); startHeroTimer();
function buildGamesGrid(gameList) {
  const grid = document.getElementById('gamesGrid');
  const list = gameList || GAMES;
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-state__icon">🎮</div><p class="empty-state__msg">Nenhum jogo encontrado.</p></div>`;
    return;
  }
  grid.innerHTML = list.map(g => `
    <article class="game-card" data-id="${g.id}" tabindex="0" role="button" aria-label="${g.title}">
      <img class="game-card__img" src="${g.image}" alt="${g.title}" loading="lazy" ${imgWithFallback(g.image, g.title)} />
      <div class="game-card__body">
        <div class="game-card__meta"><span class="tag">${g.category}</span></div>
        <h3 class="game-card__title">${g.title}</h3>
        <p class="game-card__desc">${g.description}</p>
      </div>
      <div class="game-card__footer">
        <button class="game-card__btn">Ver Detalhes →</button>
      </div>
    </article>`).join('');
  grid.querySelectorAll('.game-card').forEach(card => {
    const open = () => { const game = GAMES.find(g => g.id === +card.dataset.id); if (game) openModal(game); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }});
  });
}

function buildCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="cat-card" data-category="${cat.name}" tabindex="0" role="button" aria-label="${cat.name}">
      <span class="cat-card__icon">${cat.icon}</span>
      <span class="cat-card__name">${cat.name}</span>
      <span class="cat-card__count">${countByCategory(cat.name)} jogo${countByCategory(cat.name) !== 1 ? 's' : ''}</span>
    </div>`).join('');
  grid.querySelectorAll('.cat-card').forEach(card => {
    const filter = () => { filterGames(card.dataset.category); document.getElementById('featured').scrollIntoView({ behavior: 'smooth' }); };
    card.addEventListener('click', filter);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); filter(); }});
  });
}

let activeFilter = null;
function filterGames(cat) {
  const sub = document.querySelector('#featured .section__subtitle');
  if (activeFilter === cat) {
    activeFilter = null;
    if (sub) sub.textContent = 'Curadoria semanal para você';
    buildGamesGrid();
    return;
  }
  activeFilter = cat;
  if (sub) sub.textContent = `Filtrando: ${cat} — clique novamente para ver todos`;
  buildGamesGrid(GAMES.filter(g => g.category === cat));
}

const modal          = document.getElementById('gameModal');
const modalBackdrop  = document.getElementById('modalBackdrop');
const modalClose     = document.getElementById('modalClose');
const modalHero      = document.getElementById('modalHero');
const modalCategory  = document.getElementById('modalCategory');
const modalTitle     = document.getElementById('modalTitle');
const modalDesc      = document.getElementById('modalDesc');
const modalGallery   = document.getElementById('modalGallery');
const modalReqs      = document.getElementById('modalReqs');
const modalActionBtn = document.getElementById('modalActionBtn');

function openModal(game) {
  modalHero.style.backgroundImage = `url('${game.banner}')`;
  modalCategory.textContent = game.category;
  modalTitle.textContent    = game.title;
  modalDesc.textContent     = game.fullDescription || game.description;

  const imgs = (game.gallery && game.gallery.length) ? game.gallery : [game.image, game.banner, game.image];
  modalGallery.innerHTML = imgs.map(src => `
    <img class="gallery__img" src="${src}" alt="${game.title}" loading="lazy"
         onerror="this.style.display='none'" />`).join('');

  modalReqs.innerHTML = game.requirements
    ? Object.entries(game.requirements).map(([k,v]) => `
        <div class="sysreq__item">
          <dt class="sysreq__key">${k}</dt>
          <dd class="sysreq__val">${v}</dd>
        </div>`).join('')
    : '<dd class="sysreq__val" style="color:var(--text-muted)">Não disponível</dd>';

  modalActionBtn.textContent = 'Jogar Agora';
  modalActionBtn.onclick = () => {
    modalActionBtn.textContent = '✓ Adicionado!';
    setTimeout(() => { modalActionBtn.textContent = 'Jogar Agora'; }, 2000);
  };

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() { modal.classList.remove('open'); document.body.style.overflow = ''; }
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


document.getElementById('loginBtn').addEventListener('click', () => {
  alert('Em breve: sistema de login da MicaGames! 🎮');
});
document.addEventListener('DOMContentLoaded', () => {
  buildGamesGrid();
  buildCategories();
});