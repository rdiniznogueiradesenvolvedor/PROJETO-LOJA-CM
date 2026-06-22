const products = [
      { id: 1, name: "Notebook Pro 15\" i7 16GB", cat: "notebooks", price: 3899.90, oldPrice: 4299.90, badge: "-10%", desc: "Intel i7 12ª ger, 16GB RAM, SSD 512GB, tela 15.6\" Full HD IPS", icon: "laptop" },
      { id: 2, name: "PC Gamer RTX 4060 32GB", cat: "desktops", price: 5499.90, oldPrice: null, badge: "Novo", desc: "Ryzen 7 5700X, RTX 4060 8GB, 32GB DDR4, SSD 1TB NVMe", icon: "monitor" },
      { id: 3, name: "SSD NVMe 1TB Kingston", cat: "armazenamento", price: 357.40, oldPrice: 549.90, badge: "-35%", desc: "Leitura 3500MB/s, gravação 3000MB/s, garantia 5 anos", icon: "database" },
      { id: 4, name: "Monitor Gamer 27\" 165Hz", cat: "perifericos", price: 1424.90, oldPrice: 1899.90, badge: "-25%", desc: "IPS, 1ms, FreeSync, HDR10, 2560x1440, ajuste de altura", icon: "monitor" },
      { id: 5, name: "Teclado Mecânico RGB", cat: "perifericos", price: 239.90, oldPrice: 399.90, badge: "-40%", desc: "Switch Blue, anti-ghosting, iluminação RGB por tecla", icon: "keyboard" },
      { id: 6, name: "Mouse Gamer 16000 DPI", cat: "perifericos", price: 189.90, oldPrice: null, badge: null, desc: "Sensor óptico, 7 botões programáveis, peso ajustável", icon: "mouse" },
      { id: 7, name: "Memória DDR4 32GB (2x16)", cat: "componentes", price: 449.90, oldPrice: 599.90, badge: "-25%", desc: "3200MHz, CL16, dual channel, dissipador em alumínio", icon: "cpu" },
      { id: 8, name: "Webcam 4K AutoFocus", cat: "perifericos", price: 329.90, oldPrice: null, badge: null, desc: "4K Ultra HD, microfone duplo, correção de luz automática", icon: "webcam" },
      { id: 9, name: "Roteador Wi-Fi 6 Mesh", cat: "armazenamento", price: 489.90, oldPrice: 649.90, badge: "-25%", desc: "Cobertura 300m², 200 dispositivos, tri-band, MU-MIMO", icon: "wifi" },
      { id: 10, name: "Notebook Ultra 14\" Ryzen 5", cat: "notebooks", price: 2899.90, oldPrice: 3199.90, badge: "-10%", desc: "Ryzen 5 7530U, 8GB RAM, SSD 256GB, tela 14\" IPS, leve", icon: "laptop" },
      { id: 11, name: "Placa Mãe B550 ATX", cat: "componentes", price: 799.90, oldPrice: null, badge: null, desc: "AM4, DDR4, PCIe 4.0, Wi-Fi 6 integrado, 2x M.2 NVMe", icon: "cpu" },
      { id: 12, name: "Headset Gamer 7.1 Surround", cat: "perifericos", price: 279.90, oldPrice: 349.90, badge: "-20%", desc: "Drivers 50mm, som surround virtual, microfone removível", icon: "headset" },
    ];

    const productIcons = {
      laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
      monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
      database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="6" width="20" height="12" rx="2"/><line x1="6" y1="10" x2="6" y2="10.01"/><line x1="10" y1="10" x2="10" y2="10.01"/><line x1="14" y1="10" x2="14" y2="10.01"/><line x1="18" y1="10" x2="18" y2="10.01"/></svg>',
      mouse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="2" width="12" height="20" rx="6"/><line x1="12" y1="6" x2="12" y2="10"/></svg>',
      cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>',
      webcam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
      wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
      headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>'
    };

    // ==================== CART STATE ====================
    let cart = [];

    // ==================== RENDER PRODUCTS ====================
    function renderProducts(filter = 'todos') {
      const grid = document.getElementById('productGrid');
      const filtered = filter === 'todos' ? products : products.filter(p => p.cat === filter);
      grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-cat="${p.cat}">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        ${productIcons[p.icon] || productIcons.monitor}
      </div>
      <div class="product-info">
        <div class="product-cat">${p.cat}</div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-bottom">
          <div class="product-price">
            R$ ${p.price.toFixed(2).replace('.', ',')}
            <small>ou 12x de R$ ${(p.price / 12).toFixed(2).replace('.', ',')}</small>
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})" aria-label="Adicionar ao carrinho">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
    }

    function filterProducts(cat) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      event.target.classList.add('active');
      renderProducts(cat);
    }

    // ==================== CART FUNCTIONS ====================
    function addToCart(id) {
      const product = products.find(p => p.id === id);
      const existing = cart.find(item => item.id === id);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      updateCart();
      showToast(`${product.name.substring(0, 25)}... adicionado!`);
    }

    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      updateCart();
    }

    function changeQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
      }
      updateCart();
    }

    function updateCart() {
      const count = cart.reduce((sum, i) => sum + i.qty, 0);
      const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
      const pix = total * 0.95;

      document.getElementById('cartCount').textContent = count;
      const countEl = document.getElementById('cartCount');
      countEl.classList.remove('bump');
      void countEl.offsetWidth;
      countEl.classList.add('bump');

      const cartItems = document.getElementById('cartItems');
      const cartEmpty = document.getElementById('cartEmpty');
      const cartFooter = document.getElementById('cartFooter');

      if (cart.length === 0) {
        cartItems.innerHTML = `<div class="cart-empty" id="cartEmpty">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
      <p>Seu carrinho está vazio</p>
      <a href="#produtos" class="btn-secondary" onclick="toggleCart()" style="font-size:.85rem;padding:10px 24px">Ver produtos</a>
    </div>`;
        cartFooter.style.display = 'none';
      } else {
        cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${productIcons[item.icon] || productIcons.monitor}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remover</button>
          </div>
        </div>
      </div>
    `).join('');
        cartFooter.style.display = 'block';
        document.getElementById('cartTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
        document.getElementById('cartPix').textContent = `R$ ${pix.toFixed(2).replace('.', ',')}`;

        // Update WhatsApp checkout link
        const items = cart.map(i => `• ${i.name} (x${i.qty}) - R$ ${(i.price * i.qty).toFixed(2).replace('.', ',')}`).join('%0A');
        const msg = `Olá! Quero finalizar meu pedido:%0A%0A${items}%0A%0ATotal: R$ ${total.toFixed(2).replace('.', ',')}%0A(5% desc. PIX: R$ ${pix.toFixed(2).replace('.', ',')})`;
        document.getElementById('checkoutBtn').href = `https://wa.me/5500000000000?text=${msg}`;
      }
    }

    function toggleCart() {
      document.getElementById('cartSidebar').classList.toggle('open');
      document.getElementById('cartOverlay').classList.toggle('open');
      document.body.style.overflow = document.getElementById('cartSidebar').classList.contains('open') ? 'hidden' : '';
    }

    // ==================== SEARCH ====================
    function toggleSearch() {
      const bar = document.getElementById('searchBar');
      bar.classList.toggle('open');
      if (bar.classList.contains('open')) {
        document.getElementById('searchInput').focus();
      }
    }

    function handleSearch(e) {
      if (e.key === 'Enter') {
        const q = e.target.value.toLowerCase().trim();
        if (!q) return renderProducts('todos');
        const grid = document.getElementById('productGrid');
        const filtered = products.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.cat.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q)
        );
        grid.innerHTML = filtered.length ? filtered.map(p => `
      <div class="product-card" data-cat="${p.cat}">
        <div class="product-img">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          ${productIcons[p.icon] || productIcons.monitor}
        </div>
        <div class="product-info">
          <div class="product-cat">${p.cat}</div>
          <h3 class="product-name">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-bottom">
            <div class="product-price">
              R$ ${p.price.toFixed(2).replace('.', ',')}
              <small>ou 12x de R$ ${(p.price / 12).toFixed(2).replace('.', ',')}</small>
            </div>
            <button class="add-cart-btn" onclick="addToCart(${p.id})" aria-label="Adicionar ao carrinho">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
        </div>
      </div>
    `).join('') : '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px">Nenhum produto encontrado.</p>';
        document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
      }
    }

    // ==================== MOBILE MENU ====================
    function toggleMobileMenu() {
      document.getElementById('mobileMenu').classList.toggle('open');
    }

    // ==================== FAQ ====================
    function toggleFaq(btn) {
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    }

    // ==================== COUNTDOWN ====================
    function startCountdown() {
      let total = 8 * 3600 + 42 * 60 + 15;
      function tick() {
        if (total <= 0) total = 8 * 3600 + 42 * 60 + 15;
        const h = Math.floor(total / 3600);
        const m = Math.floor((total % 3600) / 60);
        const s = total % 60;
        document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
        document.getElementById('cdMins').textContent = String(m).padStart(2, '0');
        document.getElementById('cdSecs').textContent = String(s).padStart(2, '0');
        total--;
      }
      tick();
      setInterval(tick, 1000);
    }

    // ==================== SCROLL ANIMATIONS ====================
    function initScrollAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    }

    // ==================== COUNTER ANIMATION ====================
    function animateCounters() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.count);
            if (!target) return;
            let current = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              el.textContent = current.toLocaleString('pt-BR') + '+';
            }, 30);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
    }

    // ==================== HEADER SCROLL ====================
    function initHeaderScroll() {
      window.addEventListener('scroll', () => {
        document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);
      });
    }

    // ==================== TOAST ====================
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toastMsg').textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2500);
    }

    // ==================== NEWSLETTER ====================
    function handleNewsletter(e) {
      e.preventDefault();
      const input = e.target.querySelector('input');
      showToast('E-mail cadastrado com sucesso!');
      input.value = '';
    }

    // ==================== CATEGORY FILTER LINK ====================
    document.querySelectorAll('.cat-card').forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const cat = card.dataset.cat;
        document.querySelector(`#produtos`).scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('active');
            if (b.textContent.toLowerCase().includes(cat) || (cat && b.textContent === 'Todos')) {
              // find matching button
            }
          });
          // Activate matching filter
          const btns = document.querySelectorAll('.filter-btn');
          btns.forEach(b => {
            b.classList.remove('active');
            if (b.getAttribute('onclick')?.includes(`'${cat}'`)) {
              b.classList.add('active');
            }
          });
          renderProducts(cat);
        }, 500);
      });
    });

    // ==================== INIT ====================
    document.addEventListener('DOMContentLoaded', () => {
      renderProducts();
      startCountdown();
      initScrollAnimations();
      animateCounters();
      initHeaderScroll();
    });