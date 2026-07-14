import './style.css'

// Initial State / Mock Data
const INITIAL_POSTS = [
  {
    id: 1,
    author: 'profe_lab',
    title: 'Storytime de cómo casi quemo la placa por no leer el voltaje del motor',
    narration: 'Estaba tan emocionado por ver el motor girar que conecté el pin de 5V del Arduino directamente a un motor de 12V sin driver. Escuché un "click" y sentí olor a ozono. ¡Por suerte el regulador aguantó!',
    image: '/fail.png',
    code: `// El código del desastre
void setup() {
  pinMode(9, OUTPUT);
}
void loop() {
  digitalWrite(9, HIGH); // Directo al motor... NO HAGAN ESTO
}`,
    hashtags: ['#ErrorDeVoltaje', '#CasiFuego', '#ArduinoNano'],
    reactions: {
      'F': 12,
      'Me pasó': 5,
      'GG': 0,
      'Si soy': 8,
      'Ayuda': 0
    },
    userReacted: null,
    timestamp: 'Hace 2 horas'
  },
  {
    id: 2,
    author: 'estudiante_genio',
    title: '¡Victoria! Logré que el sensor ultrasónico detecte la distancia sin ruido',
    narration: 'Después de 3 horas de debugging, descubrí que el cable del Echo estaba roto por dentro. Reemplacé el cable y ahora los valores son estables como una roca.',
    image: '/victory.png',
    code: `long duration;
int distance;
void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  // ... resto del código estable
}`,
    hashtags: ['#CableRoto', '#Solucionado', '#GG'],
    reactions: {
      'F': 0,
      'Me pasó': 2,
      'GG': 15,
      'Si somos': 4,
      'Ayuda': 0
    },
    userReacted: null,
    timestamp: 'Hace 5 horas'
  }
];

class StorytimeApp {
  constructor() {
    this.posts = JSON.parse(localStorage.getItem('storytime_posts')) || INITIAL_POSTS;
    this.feedElement = document.getElementById('feed');
    this.newPostBtn = document.getElementById('new-post-btn');
    this.modalContainer = document.getElementById('modal-container');
    
    this.init();
  }

  init() {
    this.renderPosts();
    this.setupEventListeners();
  }

  savePosts() {
    localStorage.setItem('storytime_posts', JSON.stringify(this.posts));
  }

  renderPosts(filterHashtag = null) {
    this.feedElement.innerHTML = '';
    
    const postsToRender = filterHashtag 
      ? this.posts.filter(p => p.hashtags.includes(filterHashtag))
      : this.posts;

    postsToRender.sort((a, b) => b.id - a.id).forEach(post => {
      const postCard = this.createPostCard(post);
      this.feedElement.appendChild(postCard);
    });
  }

  createPostCard(post) {
    const card = document.createElement('article');
    card.className = 'post-card';
    
    const hashtagHtml = post.hashtags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    const reactionsHtml = Object.entries(post.reactions).map(([type, count]) => `
      <button class="reaction-btn ${post.userReacted === type ? 'active' : ''}" data-post-id="${post.id}" data-type="${type}">
        ${type} <span class="count">${count}</span>
      </button>
    `).join('');

    card.innerHTML = `
      <div class="post-header">
        <h2 class="post-title">${post.title}</h2>
        <div class="post-meta">
          <span>@${post.author}</span> • <span>${post.timestamp}</span>
        </div>
      </div>
      <div class="post-content">
        <p class="post-narration">${post.narration}</p>
        ${post.image ? `<div class="post-media"><img src="${post.image}" alt="Evidencia visual"></div>` : ''}
        ${post.code ? `<div class="post-code"><pre><code>${this.escapeHtml(post.code)}</code></pre></div>` : ''}
      </div>
      <div class="post-hashtags">${hashtagHtml}</div>
      <div class="post-actions">${reactionsHtml}</div>
    `;

    // Add reaction listeners
    card.querySelectorAll('.reaction-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const type = btn.getAttribute('data-type');
        this.handleReaction(post.id, type);
      });
    });

    return card;
  }

  handleReaction(postId, type) {
    const post = this.posts.find(p => p.id === postId);
    if (!post) return;

    if (post.userReacted === type) {
      post.reactions[type]--;
      post.userReacted = null;
    } else {
      if (post.userReacted) {
        post.reactions[post.userReacted]--;
      }
      post.reactions[type]++;
      post.userReacted = type;
    }

    this.savePosts();
    this.renderPosts();
  }

  setupEventListeners() {
    this.newPostBtn.addEventListener('click', () => this.showModal());
    
    // Hashtag filtering in sidebar
    document.querySelectorAll('.hashtag').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tag = link.textContent;
        this.renderPosts(tag);
      });
    });

    // Logo click to reset feed
    document.querySelector('.logo').addEventListener('click', () => {
      this.renderPosts();
    });
  }

  showModal() {
    this.modalContainer.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="modal-title">Abro hilo...</h2>
          </div>
          <form id="new-post-form" class="post-form">
            <div class="form-group">
              <label for="title">Título Narrativo</label>
              <input type="text" id="post-title" class="form-control" placeholder="Ej: Storytime de cómo casi exploto un capacitor" required>
            </div>
            <div class="form-group">
              <label for="narration">La Historia</label>
              <textarea id="post-narration" class="form-control" placeholder="Contanos qué pasó y cómo lo resolviste..." required></textarea>
            </div>
            <div class="form-group">
              <label for="code">Recorte de Código (opcional)</label>
              <textarea id="post-code" class="form-control code-editor" placeholder="Pega tu código acá..."></textarea>
            </div>
            <div class="form-group">
              <label for="hashtags">Hashtags (separados por coma)</label>
              <input type="text" id="post-hashtags" class="form-control" placeholder="#CableRoto, #ErrorDeSintaxis">
            </div>
            <div class="form-footer">
              <button type="button" id="cancel-post" class="btn btn-ghost">Cancelar</button>
              <button type="submit" class="btn btn-primary">Publicar Storytime</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const form = document.getElementById('new-post-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.createNewPost();
    });

    document.getElementById('cancel-post').addEventListener('click', () => {
      this.modalContainer.innerHTML = '';
    });
  }

  createNewPost() {
    const title = document.getElementById('post-title').value;
    const narration = document.getElementById('post-narration').value;
    const code = document.getElementById('post-code').value;
    const hashtagsRaw = document.getElementById('post-hashtags').value;
    
    const hashtags = hashtagsRaw.split(',')
      .map(t => t.trim())
      .map(t => t.startsWith('#') ? t : `#${t}`)
      .filter(t => t.length > 1);

    const newPost = {
      id: Date.now(),
      author: 'usuario_anon',
      title,
      narration,
      code,
      image: null, // Simulation of upload
      hashtags,
      reactions: {
        'F': 0,
        'Me pasó': 0,
        'GG': 0,
        'Si soy': 0,
        'Ayuda': 0
      },
      userReacted: null,
      timestamp: 'Ahora mismo'
    };

    this.posts.push(newPost);
    this.savePosts();
    this.renderPosts();
    this.modalContainer.innerHTML = '';
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Start the app
new StorytimeApp();
