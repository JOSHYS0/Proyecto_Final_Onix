/* ============================================================

  ============================================================ */

'use strict';

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");
const navbar = document.querySelector(".navbar");
const cards = document.querySelectorAll(".product-card");
const hiddenElements = document.querySelectorAll(".hidden");
const heroContent = document.querySelector(".hero-content");

const scrollObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            entry.target.classList.add("show");
                }
            });
        },
    {
    threshold: 0.15,
    } 
);

hiddenElements.forEach((element) => scrollObserver.observe(element));

window.addEventListener("scroll", () => {
    updateNavbarStyle();
    updateActiveNavLink();
});

function updateNavbarStyle() {
    if (!navbar) return;

    if (window.scrollY > 80) {
    navbar.style.background = "rgba(10,10,10,0.75)";
    navbar.style.backdropFilter = "blur(20px)";
    } else {
    navbar.style.background = "rgba(255,255,255,0.08)";
    navbar.style.backdropFilter = "blur(15px)";
    }
}

function updateActiveNavLink() {
  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 200;
    if (window.scrollY >= sectionTop) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSectionId}`
    );
  });
}


document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (event) {
    event.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

window.addEventListener("load", () => {
  if (!heroContent) return;

  heroContent.style.opacity = "0";
  heroContent.style.transform = "translateY(40px)";

  setTimeout(() => {
    heroContent.style.transition = "all 1s ease";
    heroContent.style.opacity = "1";
    heroContent.style.transform = "translateY(0px)";
  }, 300);
});



/* ──────────────────────────────────────────────
  CATÁLOGO DE PRODUCTOS
   ────────────────────────────────────────────── */
const CATALOG = [
  {
    id: 1, name: 'Yara Yellow', brand: 'Lattafa', price: 65.00,
    image: 'img/yara-yellow.jpg', category: 'perfumes',
    family: 'Floral Frutal', gender: 'Femenino',
    intensity: 'EDP', duration: '6–8 horas', projection: 'Moderada',
    season: 'Primavera / Verano', use: ['Día', 'Casual', 'Oficina'],
    notes: { top: 'Mandarina, Pera', heart: 'Rosa, Jazmín', base: 'Vainilla, Almizcle blanco' },
    description: 'Una fragancia luminosa y dulce que envuelve con notas frutales y florales sobre una base cálida de vainilla. Elegante, femenina y perfecta para el día a día.'
  },
  {
    id: 2, name: 'Yara White', brand: 'Lattafa', price: 65.00,
    image: 'img/yara-white.jpg', category: 'perfumes',
    family: 'Floral Amaderado', gender: 'Femenino',
    intensity: 'EDP', duration: '7–9 horas', projection: 'Moderada–Alta',
    season: 'Todo el año', use: ['Día', 'Noche', 'Eventos'],
    notes: { top: 'Bergamota, Limón', heart: 'Iris, Magnolia', base: 'Sándalo, Cedro' },
    description: 'Pura elegancia blanca. Una composición sofisticada con apertura cítrica, corazón floral cremoso y fondo amaderado que perdura en la piel con distinción.'
  },
  {
    id: 3, name: 'Yara Pink', brand: 'Lattafa', price: 65.00,
    image: 'img/yara-pink.jpg', category: 'perfumes',
    family: 'Gourmand Frutal', gender: 'Femenino',
    intensity: 'EDP', duration: '6–8 horas', projection: 'Moderada',
    season: 'Primavera', use: ['Día', 'Casual'],
    notes: { top: 'Frambuesa, Litchi', heart: 'Rosa turca, Peonía', base: 'Vainilla, Musgo blanco' },
    description: 'Romántica y juguetona. Yara Pink seduce con frutas tropicales y pétalos rosados sobre una base gourmand irresistible. Frescura que conquista.'
  },
  {
    id: 4, name: 'Khamrah', brand: 'Lattafa', price: 65.00,
    image: 'img/Lattafa Khamrah Unisex Perfume 100 Ml -aromatic Spicy Arabian Edp Fragrance.jpeg',
    category: 'perfumes', family: 'Oriental Especiado', gender: 'Unisex',
    intensity: 'EDP', duration: '10–12 horas', projection: 'Alta',
    season: 'Otoño / Invierno', use: ['Noche', 'Eventos'],
    notes: { top: 'Canela, Nuez moscada', heart: 'Oud, Rosa', base: 'Ámbar, Vainilla, Benzoin' },
    description: 'Audaz y envolvente. Khamrah es una oda a la tradición árabe: especias cálidas, oud profundo y una base ambarada que deja una estela hipnótica e inconfundible.'
  },
  {
    id: 5, name: 'Noble Blush', brand: 'Lattafa', price: 65.00,
    image: 'img/Noble Blush_Size_ 100ml_Price_ 39,000ngn.jpeg',
    category: 'perfumes', family: 'Floral Oriental', gender: 'Femenino',
    intensity: 'EDP', duration: '8–10 horas', projection: 'Alta',
    season: 'Todo el año', use: ['Noche', 'Eventos', 'Oficina'],
    notes: { top: 'Pomelo, Bergamota', heart: 'Jazmín, Rosa', base: 'Oud blanco, Musgo, Ámbar' },
    description: 'Nobleza en estado puro. Noble Blush fusiona la frescura cítrica con un corazón floral opulento y un fondo oriental de oud blanco que emana sofisticación.'
  },
  {
    id: 6, name: '9PM Rebel', brand: 'Afnan', price: 65.00,
    image: 'img/9PM REBEL _60,000.jpeg',
    category: 'perfumes', family: 'Aromático Especiado', gender: 'Masculino',
    intensity: 'EDP', duration: '8–10 horas', projection: 'Alta',
    season: 'Otoño / Invierno', use: ['Noche', 'Eventos'],
    notes: { top: 'Cardamomo, Manzana', heart: 'Lavanda, Cashmere', base: 'Vainilla, Madera de cedro' },
    description: 'Rebelde y magnético. 9PM Rebel es la fragancia del hombre seguro que domina la noche. Aroma especiado con heart cremoso y una persistencia que impone presencia.'
  },
  {
    id: 7, name: 'Fakhar', brand: 'Lattafa', price: 65.00,
    image: 'img/Available for purchase 🛍️.jpeg',
    category: 'perfumes', family: 'Amaderado Oriental', gender: 'Masculino',
    intensity: 'EDP', duration: '10–12 horas', projection: 'Alta',
    season: 'Todo el año', use: ['Noche', 'Eventos', 'Casual'],
    notes: { top: 'Bergamota, Pimienta negra', heart: 'Oud, Cuero', base: 'Sándalo, Ámbar, Almizcle' },
    description: 'Fakhar representa el orgullo árabe hecho fragancia. Profundo, amaderado y seductor, con oud real y cuero refinado que declaran elegancia sin palabras.'
  },
  {
    id: 8, name: 'His Confession', brand: 'Ard Al Zaafaran', price: 65.00,
    image: 'img/Lattafa His Confession – A Bold Tale of Passion & Power.jpeg',
    category: 'perfumes', family: 'Floral Frutal Gourmand', gender: 'Masculino',
    intensity: 'EDP', duration: '8–10 horas', projection: 'Moderada–Alta',
    season: 'Primavera / Verano', use: ['Día', 'Casual', 'Citas'],
    notes: { top: 'Limón, Menta', heart: 'Lavanda, Manzana verde', base: 'Vainilla, Madera ahumada' },
    description: 'Una confesión aromática que mezcla frescura cítrica y especias dulces con una base vainillada profunda. Para el hombre que seduce con su presencia sin esfuerzo.'
  },
  // JOYERÍA
  {
    id: 101, name: 'Collar Elegance', brand: 'Ónix', price: 45.00,
    image: 'img/collar.jpg', category: 'joyeria',
    material: 'Plata 925', color: 'Plateado', size: 'Ajustable 40–45cm',
    description: 'Collar delicado con acabado en plata 925. Diseño minimalista que complementa cualquier outfit con sofisticación.'
  },
  {
    id: 102, name: 'Anillo Dorado', brand: 'Ónix', price: 38.00,
    image: 'img/anillo.jpg', category: 'joyeria',
    material: 'Acero inoxidable bañado en oro', color: 'Dorado', size: 'Talla 7 / 8 / 9',
    description: 'Anillo de acero inoxidable con baño de oro de alta durabilidad. Estilo clásico y contemporáneo para cada ocasión.'
  },
  {
    id: 103, name: 'Pulsera Perlas', brand: 'Ónix', price: 32.00,
    image: 'img/pulsera.jpg', category: 'joyeria',
    material: 'Perlas cultivadas + hilo de seda', color: 'Blanco marfil', size: 'Ajustable',
    description: 'Pulsera de perlas cultivadas con cierre dorado. Elegancia atemporal que realza la feminidad en cualquier momento.'
  },
  {
    id: 104, name: 'Pendientes Luna', brand: 'Ónix', price: 28.00,
    image: 'img/pendientes.jpg', category: 'joyeria',
    material: 'Plata 925 con cristal Swarovski', color: 'Plateado / Transparente', size: 'Universal',
    description: 'Pendientes de plata con cristal Swarovski en forma de luna. Sutiles, luminosos y perfectos para el uso diario o especial.'
  }
];

/* ──────────────────────────────────────────────
   CART MANAGER
   ────────────────────────────────────────────── */
const Cart = (() => {
  const KEY = 'onix_cart';

  const get = () => JSON.parse(localStorage.getItem(KEY) || '[]');
  const save = (items) => localStorage.setItem(KEY, JSON.stringify(items));

  const add = (productInput) => {
    let product = null;
    if (typeof productInput === 'number') {
      product = CATALOG.find(p => p.id === productInput);
    } else if (productInput && typeof productInput === 'object') {
      product = productInput;
    }
    if (!product || !product.id) return;

    const cart = get();
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    save(cart);
    updateAllCounters();
    showToast(`✓ ${product.name} agregado al carrito`);
  };

  const remove = (productId) => {
    save(get().filter(i => i.id !== productId));
    updateAllCounters();
  };

  const changeQty = (productId, delta) => {
    const cart = get();
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      save(cart.filter(i => i.id !== productId));
    } else {
      save(cart);
    }
    updateAllCounters();
  };

  const totalItems = () => get().reduce((sum, i) => sum + i.qty, 0);

  const subtotal = () => get().reduce((sum, i) => sum + i.price * i.qty, 0);

  return { get, add, remove, changeQty, totalItems, subtotal };
})();

/* ──────────────────────────────────────────────
   FAVORITES MANAGER
   ────────────────────────────────────────────── */
const Favorites = (() => {
  const KEY = 'onix_favorites';
  const get = () => JSON.parse(localStorage.getItem(KEY) || '[]');
  const save = (ids) => localStorage.setItem(KEY, JSON.stringify(ids));

  const toggle = (id) => {
    const favs = get();
    const idx = favs.indexOf(id);
    if (idx === -1) favs.push(id); else favs.splice(idx, 1);
    save(favs);
    return idx === -1; // true if now favorited
  };

  const isFav = (id) => get().includes(id);
  return { toggle, isFav, get };
})();

/* ──────────────────────────────────────────────
   UI HELPERS
   ────────────────────────────────────────────── */
function updateAllCounters() {
  document.querySelectorAll('#cart-count').forEach(el => {
    el.textContent = Cart.totalItems();
  });
}

function showToast(msg) {
  let toast = document.getElementById('onix-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'onix-toast';
    toast.style.cssText = `
      position:fixed;bottom:30px;right:30px;z-index:9999;
      background:rgba(255,255,255,0.12);backdrop-filter:blur(12px);
      border:1px solid rgba(255,255,255,0.25);color:#fff;
      padding:14px 22px;border-radius:8px;font-family:Poppins,sans-serif;
      font-size:0.85rem;letter-spacing:0.05em;
      transition:opacity 0.4s;pointer-events:none;opacity:0;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2800);
}

/* ──────────────────────────────────────────────
   MODAL DE PRODUCTO
   ────────────────────────────────────────────── */
function buildModal() {
  if (document.getElementById('onix-modal')) return;

  const overlay = document.createElement('div');
  overlay.id = 'onix-modal';
  overlay.style.cssText = `
    display:none;position:fixed;inset:0;z-index:8000;
    background:rgba(0,0,0,0.75);backdrop-filter:blur(6px);
    overflow-y:auto;padding:40px 16px;
  `;
  overlay.innerHTML = `
    <div id="onix-modal-inner" style="
      max-width:860px;margin:0 auto;
      background:linear-gradient(145deg,#1a1a2e,#16213e);
      border:1px solid rgba(255,255,255,0.12);border-radius:16px;
      padding:40px;color:#fff;font-family:Poppins,sans-serif;position:relative;
    ">
      <button id="onix-modal-close" style="
        position:absolute;top:16px;right:20px;background:none;border:none;
        color:#fff;font-size:1.6rem;cursor:pointer;opacity:0.7;
      ">✕</button>
      <div id="onix-modal-body"></div>
    </div>
  `;
  document.body.appendChild(overlay);

  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  overlay.querySelector('#onix-modal-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

function openModal(product) {
  buildModal();
  const body = document.getElementById('onix-modal-body');
  const isPerfume = product.category === 'perfumes';
  const isFav = Favorites.isFav(product.id);

  body.innerHTML = `
    <div style="display:flex;gap:32px;flex-wrap:wrap;align-items:flex-start;">
      <div style="flex:0 0 260px;">
        <img src="${product.image}" alt="${product.name}" style="
          width:260px;height:320px;object-fit:cover;border-radius:12px;
          border:1px solid rgba(255,255,255,0.1);
        ">
        <button class="fav-modal-btn" data-id="${product.id}" style="
          margin-top:12px;width:100%;background:none;border:1px solid rgba(255,255,255,0.3);
          color:#fff;padding:10px;border-radius:8px;cursor:pointer;font-size:0.85rem;
          font-family:Poppins,sans-serif;transition:background 0.2s;
        ">${isFav ? '❤️ En favoritos' : '🤍 Agregar a favoritos'}</button>
      </div>
      <div style="flex:1;min-width:220px;">
        <p style="color:rgba(255,255,255,0.5);font-size:0.75rem;letter-spacing:0.15em;text-transform:uppercase;margin:0 0 6px;">
          ${product.brand}
        </p>
        <h2 style="font-family:'Cormorant Garamond',serif;font-size:2rem;margin:0 0 8px;">${product.name}</h2>
        <p style="font-size:1.4rem;color:rgba(255,255,255,0.9);margin:0 0 16px;">$${product.price.toFixed(2)}</p>
        <p style="color:rgba(255,255,255,0.7);line-height:1.7;font-size:0.9rem;margin:0 0 24px;">${product.description}</p>

        ${isPerfume ? `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px;font-size:0.82rem;">
            ${[
              ['Familia olfativa', product.family],
              ['Género', product.gender],
              ['Intensidad', product.intensity],
              ['Duración', product.duration],
              ['Proyección', product.projection],
              ['Temporada', product.season],
            ].map(([label, val]) => `
              <div style="background:rgba(255,255,255,0.06);border-radius:8px;padding:10px 14px;">
                <span style="color:rgba(255,255,255,0.45);display:block;margin-bottom:3px;">${label}</span>
                <strong>${val}</strong>
              </div>
            `).join('')}
          </div>
          <div style="margin-bottom:24px;font-size:0.82rem;">
            <p style="color:rgba(255,255,255,0.45);margin:0 0 8px;text-transform:uppercase;letter-spacing:0.1em;">Pirámide olfativa</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[['Salida', product.notes.top], ['Corazón', product.notes.heart], ['Fondo', product.notes.base]].map(([label, val]) => `
                <div style="background:rgba(255,255,255,0.06);border-radius:8px;padding:10px 14px;flex:1;min-width:130px;">
                  <span style="color:rgba(255,255,255,0.45);display:block;margin-bottom:3px;">${label}</span>
                  <strong>${val}</strong>
                </div>
              `).join('')}
            </div>
          </div>
          <div style="margin-bottom:24px;font-size:0.82rem;">
            <p style="color:rgba(255,255,255,0.45);margin:0 0 8px;text-transform:uppercase;letter-spacing:0.1em;">Uso recomendado</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${product.use.map(u => `<span style="background:rgba(255,255,255,0.1);padding:5px 12px;border-radius:20px;">${u}</span>`).join('')}
            </div>
          </div>
        ` : `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px;font-size:0.82rem;">
            ${[
              ['Material', product.material],
              ['Color', product.color],
              ['Talla', product.size],
            ].map(([label, val]) => `
              <div style="background:rgba(255,255,255,0.06);border-radius:8px;padding:10px 14px;">
                <span style="color:rgba(255,255,255,0.45);display:block;margin-bottom:3px;">${label}</span>
                <strong>${val}</strong>
              </div>
            `).join('')}
          </div>
        `}

        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <button class="modal-add-btn" data-id="${product.id}" style="
            flex:1;min-width:140px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.3);
            color:#fff;padding:13px;border-radius:8px;cursor:pointer;font-family:Poppins,sans-serif;
            font-size:0.85rem;letter-spacing:0.08em;transition:background 0.2s;
          ">+ Agregar al carrito</button>
          <button class="modal-buy-btn" data-id="${product.id}" style="
            flex:1;min-width:140px;background:#fff;border:none;
            color:#000;padding:13px;border-radius:8px;cursor:pointer;font-family:Poppins,sans-serif;
            font-size:0.85rem;letter-spacing:0.08em;font-weight:600;transition:opacity 0.2s;
          ">Comprar ahora</button>
        </div>
      </div>
    </div>

    <!-- Relacionados -->
    ${getRelated(product).length ? `
      <div style="margin-top:40px;border-top:1px solid rgba(255,255,255,0.1);padding-top:32px;">
        <p style="color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.12em;font-size:0.78rem;margin-bottom:16px;">También te puede interesar</p>
        <div style="display:flex;gap:14px;overflow-x:auto;padding-bottom:8px;">
          ${getRelated(product).map(p => `
            <div class="related-card" data-id="${p.id}" style="
              min-width:130px;cursor:pointer;text-align:center;
              background:rgba(255,255,255,0.05);border-radius:10px;padding:12px;
              border:1px solid rgba(255,255,255,0.08);transition:background 0.2s;
            ">
              <img src="${p.image}" alt="${p.name}" style="width:90px;height:110px;object-fit:cover;border-radius:6px;margin-bottom:8px;">
              <p style="font-size:0.78rem;margin:0 0 4px;">${p.name}</p>
              <p style="font-size:0.8rem;color:rgba(255,255,255,0.6);">$${p.price.toFixed(2)}</p>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;

  // Events inside modal
  body.querySelector('.modal-add-btn').addEventListener('click', () => {
    Cart.add(product.id);
  });
  body.querySelector('.modal-buy-btn').addEventListener('click', () => {
    Cart.add(product.id);
    window.location.href = '/carrito.html';
  });
  body.querySelector('.fav-modal-btn').addEventListener('click', function() {
    const added = Favorites.toggle(product.id);
    this.textContent = added ? '❤️ En favoritos' : '🤍 Agregar a favoritos';
  });
  body.querySelectorAll('.related-card').forEach(card => {
    card.addEventListener('click', () => {
      const rel = CATALOG.find(p => p.id === +card.dataset.id);
      if (rel) openModal(rel);
    });
  });

  document.getElementById('onix-modal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('onix-modal');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';
}

function getRelated(product) {
  return CATALOG.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
}

/* ──────────────────────────────────────────────
   RENDER CARRITO (carrito.html)
   ────────────────────────────────────────────── */
function renderCart() {
  const cartLeft = document.querySelector('.cart-left');
  if (!cartLeft) return;

  const items = Cart.get();

  // Remove old product list if any
  const oldList = cartLeft.querySelector('.cart-items-list');
  if (oldList) oldList.remove();

  const list = document.createElement('div');
  list.className = 'cart-items-list';

  if (items.length === 0) {
    list.innerHTML = `
      <div style="padding:40px 0;text-align:center;color:rgba(255,255,255,0.5);">
        <p style="font-size:2rem;margin-bottom:12px;">🛒</p>
        <p>Tu carrito está vacío</p>
        <a href="/index.html#inventario" style="color:#fff;text-decoration:underline;font-size:0.9rem;">Ir al inventario →</a>
      </div>
    `;
  } else {
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'cart-item-card';
      card.style.cssText = `
        display:flex;gap:20px;align-items:center;flex-wrap:wrap;
        padding:20px 0;border-bottom:1px solid rgba(255,255,255,0.08);
      `;
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" style="
          width:80px;height:95px;object-fit:cover;border-radius:8px;
          border:1px solid rgba(255,255,255,0.1);flex-shrink:0;
        ">
        <div style="flex:1;min-width:160px;">
          <p style="font-size:0.72rem;color:rgba(255,255,255,0.45);letter-spacing:0.1em;margin:0 0 4px;text-transform:uppercase;">${item.brand}</p>
          <h4 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;margin:0 0 6px;">${item.name}</h4>
          <p style="font-size:1rem;color:rgba(255,255,255,0.85);margin:0;">$${item.price.toFixed(2)}</p>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <button data-action="dec" data-id="${item.id}" style="
            width:32px;height:32px;background:rgba(255,255,255,0.1);
            border:1px solid rgba(255,255,255,0.2);color:#fff;
            border-radius:6px;cursor:pointer;font-size:1.1rem;
          ">−</button>
          <span style="min-width:20px;text-align:center;">${item.qty}</span>
          <button data-action="inc" data-id="${item.id}" style="
            width:32px;height:32px;background:rgba(255,255,255,0.1);
            border:1px solid rgba(255,255,255,0.2);color:#fff;
            border-radius:6px;cursor:pointer;font-size:1.1rem;
          ">+</button>
          <button data-action="del" data-id="${item.id}" style="
            width:32px;height:32px;background:rgba(255,0,0,0.15);
            border:1px solid rgba(255,0,0,0.25);color:#ff6b6b;
            border-radius:6px;cursor:pointer;font-size:0.85rem;
          ">✕</button>
        </div>
        <p style="font-size:1rem;font-weight:600;min-width:70px;text-align:right;">
          $${(item.price * item.qty).toFixed(2)}
        </p>
      `;
      list.appendChild(card);
    });
  }

  cartLeft.appendChild(list);
  updateCartSummary();

  // Bind buttons
  list.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.id;
      if (btn.dataset.action === 'inc') Cart.changeQty(id, 1);
      if (btn.dataset.action === 'dec') Cart.changeQty(id, -1);
      if (btn.dataset.action === 'del') Cart.remove(id);
      renderCart();
    });
  });
}

function updateCartSummary() {
  const SHIPPING = 3.60, TIP = 0, SERVICE = 1.50, TAX = 0.50;
  const sub = Cart.subtotal();
  const total = sub + SHIPPING + TIP + SERVICE + TAX;

  // Update subtotal text in summary
  const rows = document.querySelectorAll('.order-row span');
  if (rows.length >= 2) {
    rows[0].textContent = `Subtotal (${Cart.totalItems()} artículo${Cart.totalItems() !== 1 ? 's' : ''})`;
    rows[1].textContent = `$${sub.toFixed(2)}`;
  }
  const totalEl = document.getElementById('total-price');
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

/* ──────────────────────────────────────────────
   BIND PRODUCT CARDS (index.html)
   ────────────────────────────────────────────── */
function bindProductCards() {
  // Main inventory cards
  document.querySelectorAll('.product-card[data-id]').forEach(card => {
    const id = +card.dataset.id;
    const product = CATALOG.find(p => p.id === id);
    if (!product) return;

    // Click on card → modal
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-to-cart') || e.target.classList.contains('price-btn')) return;
      openModal(product);
    });
    card.style.cursor = 'pointer';

    // Add to cart — solo agrega y actualiza contador, sin redirigir
    const addBtn = card.querySelector('.add-to-cart, .price-btn');
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        Cart.add(product);
        document.querySelectorAll('#cart-count').forEach(el => {
          const parent = el.parentElement;
          if (!parent) return;
          parent.style.transform = 'scale(1.3)';
          setTimeout(() => { parent.style.transform = 'scale(1)'; }, 250);
        });
      });
    }

    // Favorite heart
    addFavHeart(card, product);
  });

  // Catalog page cards without a product ID
  document.querySelectorAll('.catalogo .card').forEach(card => {
    const title = card.querySelector('h3')?.textContent.trim();
    if (!title) return;
    const brand = card.querySelector('.marca')?.textContent.trim() || '';
    const priceText = card.querySelector('.precio')?.textContent.trim() || '';
    const price = parseFloat(priceText.replace(/[^\d.,]/g, '').replace(',', '.')) || 0;
    const image = card.querySelector('img')?.getAttribute('src') || '';
    const category = card.dataset.category || 'perfumes';
    const product = {
      id: `catalogo-${title.replace(/\s+/g, '-').toLowerCase()}-${brand.replace(/\s+/g, '-').toLowerCase()}`,
      name: title,
      brand,
      price,
      image,
      category
    };

    const addBtn = card.querySelector('.precio-box button');
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        Cart.add(product);
        document.querySelectorAll('#cart-count').forEach(el => {
          const parent = el.parentElement;
          if (!parent) return;
          parent.style.transform = 'scale(1.3)';
          setTimeout(() => { parent.style.transform = 'scale(1)'; }, 250);
        });
      });
    }

    addFavHeart(card, product);
  });

  // Jewelry category buttons
  document.querySelectorAll('.category').forEach((cat, idx) => {
    const id = 101 + idx;
    const product = CATALOG.find(p => p.id === id);
    if (!product) return;
    cat.style.cursor = 'pointer';
    cat.addEventListener('click', () => openModal(product));
  });
}

function addFavHeart(card, product) {
  const heart = document.createElement('button');
  heart.className = 'fav-heart';
  heart.dataset.id = product.id;
  heart.style.cssText = `
    position:absolute;top:10px;right:10px;background:rgba(0,0,0,0.4);
    border:none;border-radius:50%;width:34px;height:34px;
    cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;
    backdrop-filter:blur(4px);transition:transform 0.2s;z-index:10;
  `;
  heart.textContent = Favorites.isFav(product.id) ? '❤️' : '🤍';
  heart.addEventListener('click', (e) => {
    e.stopPropagation();
    const added = Favorites.toggle(product.id);
    heart.textContent = added ? '❤️' : '🤍';
    heart.style.transform = 'scale(1.3)';
    setTimeout(() => { heart.style.transform = 'scale(1)'; }, 200);
  });

  const positioner = card;
  const cs = getComputedStyle(positioner);
  if (cs.position === 'static') positioner.style.position = 'relative';
  positioner.appendChild(heart);
}

/* ──────────────────────────────────────────────
   CARRUSEL (carrito.html recommended section)
   ────────────────────────────────────────────── */
function initCarousel() {
  const track = document.querySelector('.carousel-track');
  if (!track) return;

  // Bind carousel recommended cards
  track.querySelectorAll('.perfume-card').forEach((card, idx) => {
    const product = CATALOG[idx];
    if (!product) return;

    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') return;
      openModal(product);
    });

    const addBtn = card.querySelector('.btn-outline');
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        Cart.add(product.id);
      });
    }

    addFavHeart(card, product);
  });

  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const cardWidth = () => {
    const c = track.querySelector('.perfume-card');
    return c ? c.offsetWidth + 16 : 220;
  };

  if (prevBtn) prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -cardWidth() * 2, behavior: 'smooth' });
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: cardWidth() * 2, behavior: 'smooth' });
  });
}

/* ──────────────────────────────────────────────
   BOTÓN COMPRAR (checkout)
   ────────────────────────────────────────────── */
function initCheckout() {
  const btn = document.getElementById('checkout-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (Cart.totalItems() === 0) {
      showToast('🛒 Tu carrito está vacío');
      return;
    }
    const items = Cart.get();
    const lines = items.map(i => `• ${i.qty}x ${i.name} ($${(i.price * i.qty).toFixed(2)})`).join('\n');
    const total = (Cart.subtotal() + 3.60 + 1.50 + 0.50).toFixed(2);
    const msg = encodeURIComponent(`Hola! Quiero realizar este pedido:\n\n${lines}\n\n💰 Total: $${total}\n\nPor favor confirmar disponibilidad y método de pago. ¡Gracias!`);
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  });

  // Coupon (demo)
  const couponBtn = document.querySelector('.coupon .btn-outline');
  if (couponBtn) {
    couponBtn.addEventListener('click', () => {
      const input = document.querySelector('.coupon input');
      if (!input) return;
      const code = input.value.trim().toUpperCase();
      if (code === 'ONIX10') {
        showToast('✓ Cupón aplicado: 10% de descuento');
      } else if (code) {
        showToast('✕ Código no válido');
      }
    });
  }
}

/* ──────────────────────────────────────────────
   SCROLL ANIMATIONS (respects existing .hidden)
   ────────────────────────────────────────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('hidden');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.hidden').forEach(el => observer.observe(el));
}

/* ──────────────────────────────────────────────
   INIT
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  updateAllCounters();
  initScrollReveal();

  const page = window.location.pathname;

  if (page.includes('carrito')) {
    renderCart();
    initCarousel();
    initCheckout();
  } else {
    bindProductCards();
  }
});


document.addEventListener('DOMContentLoaded', function () {
	const filterButtons = document.querySelectorAll('.filtros button');
	const cards = document.querySelectorAll('.productos .card');

	function applyFilter(filter) {
		cards.forEach(card => {
			const cat = card.dataset.category || '';
			if (filter === 'todos' || cat === filter) {
				card.style.display = '';
			} else {
				card.style.display = 'none';
			}
		});
	}

	filterButtons.forEach(btn => {
		btn.addEventListener('click', () => {
			const filter = btn.dataset.filter;
			filterButtons.forEach(b => b.classList.remove('activo'));
			btn.classList.add('activo');
			applyFilter(filter);
		});
	});

	// initialize (show all)
	applyFilter('todos');
});