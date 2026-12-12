/* ==========================================================================
   MacroBar Interactive State Engine — 1:1 Mirror of Figma's 98 Variables
   (AppState: 32 | Primitives: 18 | Prototype UI: 31 | Semantic: 17)
   ========================================================================== */

const AppState = {
  // Builder Variables (ONLY for 05_Custom_Shake_Builder)
  total_kcal: 210,
  total_protein: 39,
  total_carbs: 5,
  total_fat: 4,
  total_price: 2700,
  selected_base: 'Almond Milk',
  selected_scoops: '1.5',
  creatine_added: true,
  banana_added: false,
  caffeine_added: false,
  show_caffeine_modal: false,

  // Dynamic Product Detail Variables (04_Product_Detail)
  selected_product_id: 'cocoa',
  selected_product_name: 'Cocoa Performance',
  selected_product_sub: 'Cocoa whey isolate · coffee · banana',
  selected_product_price: 2890,
  selected_product_kcal: 389,
  selected_product_protein: 38,
  selected_product_carbs: 39,
  selected_product_fat: 9,
  selected_product_sugar: 11,
  show_cocoa_photo: true,
  show_vanilla_photo: false,

  // Cart Variables (Starts EMPTY at launch = 0 KZT!)
  cart_qty: 0,
  cart_unit_price: 0,
  cart_total: 0,
  cart_item_name: 'Custom ISO100 shake',
  cart_item_meta: 'Almond Milk · 1.5 scoops ISO100 · +5g Creatine',
  cart_kcal: 210,
  cart_protein: 39,
  cart_is_empty: true,
  cart_has_items: false,
  pickup_timing: 'Hold',         // 'Immediate' | 'Hold' | 'Schedule'
  payment_method: 'Kaspi QR',    // 'Kaspi QR' | 'Apple Pay' | 'Club Deposit'
  payment_error: false,

  // Auth, Roles & Preferences
  is_logged_in: false,
  lactose_free_only: true,
  selected_role: 'Guest',        // 'Guest' | 'Member' | 'Barista'
  order_status: 'On Hold',       // 'On Hold' | 'Blending (03:45)' | 'Ready at Shelf #B-24'
  active_tab: 'Menu',
  current_screen: 'landing',
  theme_mode: 'dark',            // Semantic Mode: 'dark' | 'light'
  goal_filter: 'Muscle Gain',
  liquid_base: 'almond',         // 'almond' | 'water' | 'whole'
  protein_scoops: '1.5',         // '1.0' | '1.5'
  auth_error: false,
  pending_checkout: false,

  // Barista Live Ingredient Stock (Syncs directly with Member Shake Builder!)
  stock: {
    almond: true,
    iso100: true,
    creatine: true,
    pistachio: false
  },

  // Barista Orders Queue
  orders: [
    { id: '#B-24', title: 'Double Choc ISO100', meta: '1.5 Scoops · +5g Creatine · Almond Milk', lactoseFree: true, status: 'On Hold' },
    { id: '#B-21', title: 'Berry Clear Isolate', meta: '1 Scoop · Filtered Water · 0g Sugar', lactoseFree: true, status: 'Blending' },
    { id: '#B-19', title: 'Vanilla Whey + Banana', meta: '1 Scoop · Oat Milk', lactoseFree: true, status: 'Ready' }
  ],

  notifications: [
    { type: 'pickup', time: 'NOW', title: 'Order #B-24 Ready at Express Shelf', body: 'Your shake is ready at Invictus Samal Bar.', actionText: 'View pickup pass >', actionScreen: 'pass' },
    { type: 'warn', time: '12 MIN AGO', title: 'Almond Milk Out of Stock — Tap to swap to Oat Milk', body: 'Review the lactose-free swap before your next blend.', actionText: 'Review swap >', actionScreen: 'builder' },
    { type: 'bonus', time: 'TODAY', title: '+120 Club Bonus Points Earned', body: 'Your latest order added points to your club balance.', actionText: '', actionScreen: '' }
  ]
};

const BASE_DATA = {
  almond: { name: 'Almond Milk', kcal: 45, p: 1, c: 2, f: 3, price: 250, dairy: false },
  water:  { name: 'Filtered Water', kcal: 0, p: 0, c: 0, f: 0, price: 0, dairy: false },
  whole:  { name: 'Whole Milk', kcal: 120, p: 8, c: 12, f: 6, price: 150, dairy: true }
};

const SCOOP_DATA = {
  '1.0': { name: '1 Scoop / 25g P', kcal: 110, p: 25, c: 2, f: 0.5, price: 1600 },
  '1.5': { name: '1.5 Scoops / 38g P', kcal: 165, p: 38, c: 3, f: 1, price: 2150 }
};

const READY_SHAKES = [
  {
    id: 'vanilla',
    goal: 'Muscle Gain',
    name: 'Vanilla Recovery',
    sub: 'Vanilla whey isolate · oat milk · cinnamon',
    kcal: 348, p: 34, c: 35, f: 8, sugar: 9,
    price: 2490,
    img: 'assets/vanilla_shake.jpg'
  },
  {
    id: 'cocoa',
    goal: 'Muscle Gain',
    name: 'Cocoa Performance',
    sub: 'Cocoa whey isolate · coffee · banana',
    kcal: 389, p: 38, c: 39, f: 9, sugar: 11,
    price: 2890,
    img: 'assets/cocoa_shake.jpg'
  }
];

function recalcBuilder() {
  const b = BASE_DATA[AppState.liquid_base];
  const s = SCOOP_DATA[AppState.protein_scoops];
  let kcal = b.kcal + s.kcal;
  let p = b.p + s.p;
  let c = b.c + s.c;
  let f = b.f + s.f;
  let unitPrice = b.price + s.price;

  if (AppState.creatine_added) { unitPrice += 300; }
  if (AppState.banana_added) { kcal += 55; c += 13; unitPrice += 250; }
  if (AppState.caffeine_added) { unitPrice += 350; }

  AppState.selected_base = b.name;
  AppState.selected_scoops = AppState.protein_scoops;
  AppState.total_kcal = Math.round(kcal);
  AppState.total_protein = Math.round(p);
  AppState.total_carbs = Math.round(c);
  AppState.total_fat = Math.round(f);
  AppState.total_price = unitPrice;
}

function fmtKZT(n) {
  return n.toLocaleString('en-US') + ' ₸';
}

/* ==================== NAVIGATION & MODE SWITCHERS ==================== */
function goScreen(screen, tab) {
  AppState.current_screen = screen;
  if (tab) AppState.active_tab = tab;
  if (screen === 'admin') {
    AppState.selected_role = 'Barista';
    document.getElementById('phone-shell').style.display = 'none';
    document.getElementById('admin-shell').classList.add('visible');
  } else {
    document.getElementById('phone-shell').style.display = 'flex';
    document.getElementById('admin-shell').classList.remove('visible');
    if (AppState.selected_role === 'Barista') {
      AppState.selected_role = AppState.is_logged_in ? 'Member' : 'Guest';
    }
  }
  updateTopControls();
  renderAll();
}

function toggleTheme() {
  AppState.theme_mode = AppState.theme_mode === 'dark' ? 'light' : 'dark';
  document.getElementById('phone-shell').setAttribute('data-theme', AppState.theme_mode);
  document.getElementById('admin-shell').setAttribute('data-theme', AppState.theme_mode);
  renderAll();
}

function toggleVarsPanel() {
  document.getElementById('vars-panel').classList.toggle('hidden');
}

function updateTopControls() {
  document.getElementById('btn-view-guest').classList.toggle('active', AppState.current_screen === 'landing' || AppState.current_screen === 'auth');
  document.getElementById('btn-view-member').classList.toggle('active', ['menu', 'detail', 'builder', 'cart', 'pass', 'profile', 'notifications'].includes(AppState.current_screen));
  document.getElementById('btn-view-admin').classList.toggle('active', AppState.current_screen === 'admin');
}

/* ==================== PRODUCT DETAIL & CART ACTIONS ==================== */
function openProductDetail(productId) {
  const item = READY_SHAKES.find(s => s.id === productId) || READY_SHAKES[1];
  AppState.selected_product_id = item.id;
  AppState.selected_product_name = item.name;
  AppState.selected_product_sub = item.sub;
  AppState.selected_product_price = item.price;
  AppState.selected_product_kcal = item.kcal;
  AppState.selected_product_protein = item.p;
  AppState.selected_product_carbs = item.c;
  AppState.selected_product_fat = item.f;
  AppState.selected_product_sugar = item.sugar;
  AppState.show_vanilla_photo = item.id === 'vanilla';
  AppState.show_cocoa_photo = item.id === 'cocoa';
  goScreen('detail', 'Menu');
}

function commitItemToCart(name, meta, unitPrice, kcal, protein) {
  AppState.cart_item_name = name;
  AppState.cart_item_meta = meta;
  AppState.cart_unit_price = unitPrice;
  AppState.cart_kcal = kcal;
  AppState.cart_protein = protein;
  AppState.cart_qty = 1;
  AppState.cart_total = unitPrice;
  AppState.cart_is_empty = false;
  AppState.cart_has_items = true;

  // Conditional Gate: IF is_logged_in == false -> Auth Screen (preserving cart!)
  if (!AppState.is_logged_in) {
    AppState.pending_checkout = true;
    goScreen('auth');
    return;
  }
  goScreen('cart', 'Cart');
}

function handleAddProductToCart() {
  commitItemToCart(
    AppState.selected_product_name,
    AppState.selected_product_sub,
    AppState.selected_product_price,
    AppState.selected_product_kcal,
    AppState.selected_product_protein
  );
}

function handleAddBuilderToCart() {
  recalcBuilder();
  const meta = `${BASE_DATA[AppState.liquid_base].name} · ${AppState.protein_scoops} scoops ISO100${AppState.creatine_added ? ' · +5g Creatine' : ''}${AppState.banana_added ? ' · +Half Banana' : ''}`;
  commitItemToCart(
    'Custom ISO100 shake',
    meta,
    AppState.total_price,
    AppState.total_kcal,
    AppState.total_protein
  );
}

function handleQuickSavedOrder() {
  commitItemToCart(
    'Double Choc ISO100 + Creatine',
    'Saved recipe · Dymatize ISO100 · Almond Milk · +5g Creatine',
    2450,
    235,
    38
  );
}

function submitLogin(forceRole) {
  const phone = document.getElementById('auth-phone')?.value.trim() || '';
  const otp = document.getElementById('auth-otp')?.value.trim() || '';
  if (phone.length < 5 || otp !== '123456') {
    AppState.auth_error = true;
    renderAll();
    return;
  }
  AppState.auth_error = false;
  AppState.is_logged_in = true;
  if (forceRole === 'Barista') {
    AppState.selected_role = 'Barista';
    goScreen('admin');
    return;
  }
  AppState.selected_role = 'Member';
  if (AppState.pending_checkout && AppState.cart_has_items) {
    AppState.pending_checkout = false;
    goScreen('cart', 'Cart');
  } else {
    goScreen('menu', 'Menu');
  }
}

/* ==================== BUILDER MODIFIERS ==================== */
function setBase(key) {
  if (key === 'whole' && AppState.lactose_free_only) return;
  if (key === 'almond' && !AppState.stock.almond) return;
  AppState.liquid_base = key;
  recalcBuilder();
  renderAll();
}

function setScoops(val) {
  AppState.protein_scoops = val;
  recalcBuilder();
  renderAll();
}

function toggleCreatine() {
  if (!AppState.stock.creatine) return;
  AppState.creatine_added = !AppState.creatine_added;
  recalcBuilder();
  renderAll();
}

function toggleBanana() {
  AppState.banana_added = !AppState.banana_added;
  recalcBuilder();
  renderAll();
}

function triggerCaffeine() {
  if (!AppState.caffeine_added) {
    AppState.show_caffeine_modal = true;
    renderAll();
  } else {
    AppState.caffeine_added = false;
    recalcBuilder();
    renderAll();
  }
}

function resolveCaffeineModal(swapToCreatine) {
  AppState.show_caffeine_modal = false;
  if (swapToCreatine) {
    AppState.caffeine_added = false;
    AppState.creatine_added = true;
  } else {
    AppState.caffeine_added = true;
  }
  recalcBuilder();
  renderAll();
}

function toggleLactoseLock() {
  AppState.lactose_free_only = !AppState.lactose_free_only;
  if (AppState.lactose_free_only && AppState.liquid_base === 'whole') {
    AppState.liquid_base = AppState.stock.almond ? 'almond' : 'water';
  }
  recalcBuilder();
  renderAll();
}

/* ==================== CART STEPPER & CHECKOUT ==================== */
function stepCart(delta) {
  if (delta > 0) {
    AppState.cart_qty += 1;
    AppState.cart_total += AppState.cart_unit_price;
  } else if (AppState.cart_qty > 1) {
    AppState.cart_qty -= 1;
    AppState.cart_total -= AppState.cart_unit_price;
  } else {
    AppState.cart_qty = 0;
    AppState.cart_total = 0;
    AppState.cart_is_empty = true;
    AppState.cart_has_items = false;
  }
  renderAll();
}

function handleCheckout() {
  if (AppState.payment_error || AppState.cart_is_empty) {
    renderAll();
    return;
  }
  if (AppState.pickup_timing === 'Immediate') {
    AppState.order_status = 'Blending (03:45)';
    syncOrderB24('Blending');
  } else if (AppState.pickup_timing === 'Schedule') {
    AppState.order_status = 'Scheduled 20:15';
    syncOrderB24('On Hold');
  } else {
    AppState.order_status = 'On Hold';
    syncOrderB24('On Hold');
  }
  goScreen('pass', 'Cart');
}

function syncOrderB24(newBaristaStatus) {
  const o = AppState.orders.find(x => x.id === '#B-24');
  if (o) {
    o.title = AppState.cart_item_name;
    o.meta = AppState.cart_item_meta;
    o.status = newBaristaStatus;
    o.lactoseFree = AppState.lactose_free_only;
  }
}

function tapStartBlending() {
  AppState.order_status = 'Blending (03:45)';
  syncOrderB24('Blending');
  renderAll();
  setTimeout(() => {
    if (AppState.order_status === 'Blending (03:45)') {
      AppState.order_status = 'Ready at Shelf #B-24';
      syncOrderB24('Ready');
      AppState.notifications.unshift({
        type: 'pickup',
        time: 'JUST NOW',
        title: 'Shake #B-24 is Cold & Ready!',
        body: 'Walk straight to Express Shelf #B-24 — zero queue wait.',
        actionText: 'View pickup pass >',
        actionScreen: 'pass'
      });
      renderAll();
    }
  }, 3500);
}

/* ==================== BARISTA POS ACTIONS ==================== */
function baristaAdvanceOrder(orderId, targetStatus) {
  const o = AppState.orders.find(x => x.id === orderId);
  if (!o) return;
  o.status = targetStatus;
  if (orderId === '#B-24') {
    AppState.order_status = targetStatus === 'Ready' ? 'Ready at Shelf #B-24' : targetStatus === 'Blending' ? 'Blending (03:45)' : 'On Hold';
    if (targetStatus === 'Ready') {
      AppState.notifications.unshift({
        type: 'pickup',
        time: 'JUST NOW',
        title: 'Barista Marked #B-24 Ready!',
        body: 'Pick up your verified lactose-free shake at Express Shelf.',
        actionText: 'View pickup pass >',
        actionScreen: 'pass'
      });
    }
  }
  renderAll();
}

function baristaToggleStock(itemKey) {
  AppState.stock[itemKey] = !AppState.stock[itemKey];
  if (itemKey === 'almond' && !AppState.stock.almond) {
    if (AppState.liquid_base === 'almond') AppState.liquid_base = 'water';
    AppState.notifications.unshift({
      type: 'warn',
      time: 'JUST NOW',
      title: 'Almond Milk Disabled by Barista',
      body: 'Auto-switched your shake builder base to Filtered Water (+0 ₸).',
      actionText: 'Review swap >',
      actionScreen: 'builder'
    });
  }
  if (itemKey === 'creatine' && !AppState.stock.creatine) {
    AppState.creatine_added = false;
  }
  recalcBuilder();
  renderAll();
}

/* ==================== MOBILE SCREEN RENDERER (10 SCREENS) ==================== */
function renderPhone() {
  const vp = document.getElementById('screen-viewport');
  const dock = document.getElementById('sticky-dock-slot');
  const nav = document.getElementById('bottom-nav-slot');
  dock.innerHTML = '';
  nav.innerHTML = '';

  const showBottomNav = ['menu', 'builder', 'cart', 'profile', 'notifications'].includes(AppState.current_screen);

  // SCREEN 01: LANDING GUEST
  if (AppState.current_screen === 'landing') {
    vp.innerHTML = `
      <div class="top-nav-row">
        <div style="display:flex; align-items:center; gap:7px;">
          <span class="brand-logo-box" style="width:24px; height:24px; font-size:12px;">⚡</span>
          <strong style="font-family:var(--font-display); font-size:15px;">MacroBar</strong>
        </div>
        <span class="pill" style="font-size:10px;">SHAKE BAR / KZ</span>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:9.5px; font-weight:700; color:var(--text-success); letter-spacing:0.06em;">
        <span>SPORTS NUTRITION, ON DEMAND</span><span class="muted" style="font-size:9.5px;">01 / EXPRESS</span>
      </div>
      <div style="border-radius:16px; overflow:hidden; border:1px solid var(--border-subtle); position:relative;">
        <img src="assets/hero_shaker.jpg" alt="MacroBar matte black neon shaker" style="width:100%; height:195px; object-fit:cover; display:block;" />
        <div style="position:absolute; bottom:0; left:0; right:0; padding:8px 12px; background:linear-gradient(transparent,rgba(15,17,21,0.92)); display:flex; justify-content:space-between; font-size:9px; font-weight:700; color:#CCFF00; letter-spacing:0.06em;">
          <span>THE POST-WORKOUT PIT STOP</span><span style="color:#E2E8F0;">ALMATY, KZ</span>
        </div>
      </div>
      <div>
        <div class="heading-1">Zero Queue.<br/><span style="color:#CCFF00; background:#0F1115; padding:0 5px; border-radius:4px;">Exact Macros.</span></div>
        <p class="muted" style="margin-top:6px;">Build your shake to the gram. Pre-order it from your gym bar and pick it up on your terms.</p>
      </div>
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
        <div class="ui-card" style="padding:10px 6px; text-align:center; gap:3px;">
          <span style="font-size:13px;">⚡</span>
          <strong style="font-size:11px;">&lt;90s Pickup</strong>
        </div>
        <div class="ui-card" style="padding:10px 6px; text-align:center; gap:3px;">
          <span style="font-size:13px;">✓</span>
          <strong style="font-size:11px;">100% Macro</strong>
        </div>
        <div class="ui-card" style="padding:10px 6px; text-align:center; gap:3px;">
          <span style="font-size:13px;">🛡️</span>
          <strong style="font-size:11px;">0g Lactose</strong>
        </div>
      </div>
      <div style="margin-top:auto; display:flex; flex-direction:column; gap:8px; padding-top:6px;">
        <button class="btn-primary" onclick="goScreen('menu','Menu')">Explore Bar Menu</button>
        <button class="btn-secondary" onclick="goScreen('auth')">Sign In</button>
      </div>
    `;
  }

  // SCREEN 02: AUTH LOGIN / SIGNUP (WITH INLINE ERROR STATE)
  else if (AppState.current_screen === 'auth') {
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('landing')">&larr;</button>
        <strong style="font-family:var(--font-display);">MacroBar</strong>
        <span style="width:40px;"></span>
      </div>
      <div>
        <div class="kicker" style="color:${AppState.auth_error ? 'var(--text-error)' : 'var(--text-success)'};">
          ${AppState.auth_error ? 'ACCESS / CHECK YOUR DETAILS' : 'ACCESS / INVICTUS SAMAL'}
        </div>
        <div class="heading-1" style="margin-top:3px;">Sign in to MacroBar</div>
        <p class="muted" style="margin-top:4px;">${AppState.pending_checkout ? 'Your shake is saved! Sign in to complete checkout and unlock express pickup.' : 'Use your mobile number or email to access saved stacks and live pickup.'}</p>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <button class="btn-primary" style="min-height:42px; font-size:12.5px;">👤 Club Member</button>
        <button class="btn-secondary" style="min-height:42px; font-size:12.5px;" onclick="goScreen('admin')">⚡ Barista</button>
      </div>
      <div class="input-group">
        <label class="input-label">KZ phone or email</label>
        <input id="auth-phone" class="ui-input" value="+7 701 555 0182" placeholder="+7 (___) ___-__-__" />
      </div>
      <div class="input-group">
        <label class="input-label">SMS verification code (Demo OTP: <code>123456</code>)</label>
        <input id="auth-otp" class="ui-input ${AppState.auth_error ? 'error' : ''}" value="${AppState.auth_error ? '000000' : '123456'}" placeholder="6-digit OTP" />
        ${AppState.auth_error ? '<div class="error-msg">⚠ Invalid phone number or wrong SMS code</div>' : ''}
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:11.5px;">
        <span class="muted">${AppState.auth_error ? 'Check the number or request a new code' : "We'll send a one-time code."}</span>
        <button style="background:none; border:none; color:#CCFF00; background-color:#0F1115; padding:2px 6px; border-radius:4px; font-weight:700; cursor:pointer; font-size:11px;" onclick="${AppState.auth_error ? "AppState.auth_error=false; renderAll()" : "document.getElementById('auth-otp').value='000000'; submitLogin('Member')"}">
          ${AppState.auth_error ? 'Resend SMS' : 'Test Error'}
        </button>
      </div>
      <div class="ui-card" style="padding:10px 12px; font-size:11.5px; color:var(--text-success); background:var(--success-tint); border-color:var(--text-success);">
        🛡️ Secure sign-in with a one-time SMS code.
      </div>
      <div style="margin-top:auto; padding-top:8px;">
        <button class="btn-primary" onclick="submitLogin('Member')">Sign In</button>
      </div>
    `;
  }

  // SCREEN 03: HOME BAR MENU
  else if (AppState.current_screen === 'menu') {
    vp.innerHTML = `
      <div class="top-nav-row">
        <select class="ui-select" style="min-height:36px; width:auto; padding:4px 10px; font-size:12px; font-weight:600;">
          <option>📍 Invictus Samal Bar</option>
          <option>📍 World Class Almaty</option>
          <option>📍 Hero's Journey</option>
        </select>
        <button class="pill ${AppState.lactose_free_only ? 'pill-volt' : ''}" onclick="toggleLactoseLock()">
          ${AppState.lactose_free_only ? '✓ Lactose-Free Lock' : 'Lactose Filter OFF'}
        </button>
      </div>
      <div class="top-nav-row">
        <div class="heading-1">Bar menu</div>
        <span class="pill pill-info" style="font-size:10px;">🕒 BAR OPEN</span>
      </div>
      <div class="chip-row">
        ${['Muscle Gain', 'Cut <210 kcal', 'Pre-Workout'].map(g => `
          <button class="chip ${AppState.goal_filter === g ? 'active' : ''}" onclick="AppState.goal_filter='${g}'; renderAll()">${g}</button>
        `).join('')}
      </div>
      <div class="top-nav-row"><strong style="font-size:12.5px;">Saved stack</strong><span class="muted" style="font-size:10.5px;">YOUR USUAL</span></div>
      <div class="ui-card featured">
        <div class="top-nav-row">
          <span class="kicker">POST-WORKOUT</span>
          <span class="pill pill-volt" style="padding:2px 8px; font-size:10px;">⚡ FEATURED</span>
        </div>
        <div class="top-nav-row">
          <div class="heading-3">Double Choc ISO100 + Creatine</div>
          <strong class="tabular">2,450 ₸</strong>
        </div>
        <div class="muted" style="font-size:11.5px;">Saved recipe · chocolate isolate + creatine</div>
        <div class="top-nav-row" style="font-size:11.5px; font-weight:700;">
          <span style="color:var(--text-success);">● P 38 g</span>
          <span style="color:var(--text-info);">● C 12 g</span>
          <span style="color:var(--text-warning);">● F 4 g</span>
          <span>235 kcal</span>
        </div>
        <button class="btn-primary" style="min-height:44px;" onclick="handleQuickSavedOrder()">+ Order saved stack</button>
      </div>

      <div class="top-nav-row" style="margin-top:2px;"><strong style="font-size:12.5px;">Ready-made shakes</strong><span class="muted" style="font-size:10.5px;">2 AVAILABLE</span></div>
      ${READY_SHAKES.map(s => `
        <div class="ui-card" style="cursor:pointer; flex-direction:row; justify-content:space-between; align-items:center; padding:9px 11px;" onclick="openProductDetail('${s.id}')">
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="${s.img}" alt="${s.name}" style="width:48px; height:48px; border-radius:9px; object-fit:cover; border:1px solid var(--border-subtle);" />
            <div>
              <div class="heading-3" style="font-size:13.5px;">${s.name}</div>
              <div class="muted" style="font-size:11px;">${s.kcal} kcal · ${s.p}g protein</div>
            </div>
          </div>
          <strong class="tabular" style="font-size:13.5px;">${fmtKZT(s.price)} &rsaquo;</strong>
        </div>
      `).join('')}
    `;
  }

  // SCREEN 04: DYNAMIC PRODUCT DETAIL (SWITCHES VANILLA VS COCOA PHOTO + DATA!)
  else if (AppState.current_screen === 'detail') {
    const heroImg = AppState.show_vanilla_photo ? 'assets/vanilla_shake.jpg' : 'assets/cocoa_shake.jpg';
    const blendLabel = AppState.show_vanilla_photo ? '01 / RECOVERY BLEND' : '02 / PERFORMANCE BLEND';
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
        <strong>Shake details</strong>
        <span class="pill pill-success">0g Lactose</span>
      </div>
      <div style="border-radius:14px; overflow:hidden; border:1px solid var(--border-subtle);">
        <img src="${heroImg}" alt="${AppState.selected_product_name}" style="width:100%; height:175px; object-fit:cover; display:block;" />
      </div>
      <div style="display:flex; justify-content:space-between; font-size:9.5px; font-weight:700; color:var(--text-success); letter-spacing:0.06em;">
        <span>${blendLabel}</span><span class="muted" style="font-size:9.5px;">BAR RECIPE</span>
      </div>
      <div class="top-nav-row">
        <div>
          <div class="heading-2">${AppState.selected_product_name}</div>
          <div class="muted" style="font-size:11.5px;">${AppState.selected_product_sub}</div>
        </div>
        <strong class="heading-2 tabular" style="color:var(--text-warning);">${fmtKZT(AppState.selected_product_price)}</strong>
      </div>
      <div class="ui-card">
        <div class="top-nav-row"><strong>Macro breakdown</strong><strong class="tabular">${AppState.selected_product_kcal} kcal</strong></div>
        <div style="display:flex; flex-direction:column; gap:6px; font-size:11.5px;">
          <div><div class="top-nav-row"><span>Protein</span><strong style="color:var(--text-success);">${AppState.selected_product_protein} g</strong></div><div class="seg-track"><div style="width:78%; background:var(--p-emerald-protein);"></div></div></div>
          <div><div class="top-nav-row"><span>Carbs</span><strong style="color:var(--text-info);">${AppState.selected_product_carbs} g</strong></div><div class="seg-track"><div style="width:66%; background:var(--p-sky-carbs);"></div></div></div>
          <div><div class="top-nav-row"><span>Fat</span><strong style="color:var(--text-warning);">${AppState.selected_product_fat} g</strong></div><div class="seg-track"><div style="width:24%; background:var(--p-amber-warning);"></div></div></div>
          <div><div class="top-nav-row"><span>Sugar</span><strong class="muted">${AppState.selected_product_sugar} g</strong></div><div class="seg-track"><div style="width:18%; background:#64748B;"></div></div></div>
        </div>
      </div>
      <div class="input-group">
        <label class="input-label">Protein brand</label>
        <select class="ui-select">
          <option>⚡ Dymatize ISO100</option>
          <option>Optimum Nutrition Gold Standard</option>
          <option>Rule 1 Clear Isolate</option>
        </select>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:auto;">
        <button class="btn-secondary" onclick="goScreen('builder','Builder')">Customize Recipe</button>
        <button class="btn-primary" onclick="handleAddProductToCart()">Add to Cart</button>
      </div>
    `;
  }

  // SCREEN 05: CUSTOM SHAKE BUILDER (HERO SCREEN)
  else if (AppState.current_screen === 'builder') {
    const wholeLocked = AppState.lactose_free_only;
    const almondOut = !AppState.stock.almond;
    const creatineOut = !AppState.stock.creatine;

    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
        <strong>Shake builder</strong>
        <button class="pill ${AppState.lactose_free_only ? 'pill-info' : ''}" onclick="toggleLactoseLock()">
          ${AppState.lactose_free_only ? '🔒 LF LOCK' : 'LF OFF'}
        </button>
      </div>
      <div class="top-nav-row">
        <div class="heading-2">Build your shake</div>
        <span class="pill pill-volt" style="font-size:10px; padding:2px 8px;">⚡ LIVE</span>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <div class="input-label">01 Liquid Base</div>
        <button class="mod-row ${AppState.liquid_base==='almond' ? 'selected' : ''} ${almondOut ? 'disabled' : ''}" onclick="setBase('almond')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">Almond Milk</strong><div class="muted" style="font-size:10.5px;">${almondOut ? 'Out of stock (Barista toggled OFF)' : '+250 ₸ · 45 kcal'}</div></div>
          </div>
          ${almondOut ? '<span style="color:var(--text-error); font-size:10.5px; font-weight:700;">OUT</span>' : ''}
        </button>
        <button class="mod-row ${AppState.liquid_base==='water' ? 'selected' : ''}" onclick="setBase('water')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">Filtered Water</strong><div class="muted" style="font-size:10.5px;">+0 ₸ · 0 kcal</div></div>
          </div>
        </button>
        <button class="mod-row ${AppState.liquid_base==='whole' ? 'selected' : ''} ${wholeLocked ? 'disabled' : ''}" onclick="setBase('whole')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">Whole Milk</strong><div class="muted" style="font-size:10.5px;">${wholeLocked ? 'Lactose-Free Lock' : '+150 ₸ · 120 kcal'}</div></div>
          </div>
          ${wholeLocked ? '<span>🔒</span>' : ''}
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <div class="input-label">02 Protein Source</div>
        <button class="mod-row ${AppState.protein_scoops==='1.0' ? 'selected' : ''}" onclick="setScoops('1.0')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">1 Scoop / 25g P</strong><div class="muted" style="font-size:10.5px;">1,600 ₸</div></div>
          </div>
        </button>
        <button class="mod-row ${AppState.protein_scoops==='1.5' ? 'selected' : ''}" onclick="setScoops('1.5')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">1.5 Scoops / 38g P</strong><div class="muted" style="font-size:10.5px;">2,150 ₸</div></div>
          </div>
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <div class="input-label">03 Supplement Boosters</div>
        <button class="mod-row ${AppState.creatine_added ? 'selected' : ''} ${creatineOut ? 'disabled' : ''}" onclick="toggleCreatine()">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="check-box">${AppState.creatine_added ? '✓' : ''}</span>
            <div><strong style="font-size:12.5px;">+5g Creatine</strong><div class="muted" style="font-size:10.5px;">${creatineOut ? 'Out of stock' : '+300 ₸'}</div></div>
          </div>
        </button>
        <button class="mod-row ${AppState.banana_added ? 'selected' : ''}" onclick="toggleBanana()">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="check-box">${AppState.banana_added ? '✓' : ''}</span>
            <div><strong style="font-size:12.5px;">+Half Banana</strong><div class="muted" style="font-size:10.5px;">+250 ₸ · +55 kcal · +13g C</div></div>
          </div>
        </button>
        <button class="mod-row ${AppState.caffeine_added ? 'selected' : ''}" onclick="triggerCaffeine()">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="check-box">${AppState.caffeine_added ? '✓' : ''}</span>
            <div><strong style="font-size:12.5px;">Pre-Workout 200mg Caffeine</strong><div class="muted" style="font-size:10.5px;">+350 ₸ · ⚠️ Evening safety check</div></div>
          </div>
        </button>
      </div>
    `;

    dock.innerHTML = `
      <div class="macro-dock">
        <div class="macro-grid-4">
          <div><div class="macro-lbl">Energy</div><div class="macro-val">${AppState.total_kcal} kcal</div></div>
          <div><div class="macro-lbl">Protein</div><div class="macro-val" style="color:var(--text-success);">${AppState.total_protein} g</div></div>
          <div><div class="macro-lbl">Carbs</div><div class="macro-val" style="color:var(--text-info);">${AppState.total_carbs} g</div></div>
          <div><div class="macro-lbl">Fat</div><div class="macro-val" style="color:var(--text-warning);">${AppState.total_fat} g</div></div>
        </div>
        <button class="btn-primary space-between" onclick="handleAddBuilderToCart()">
          <span>Add to Cart ${!AppState.is_logged_in ? '(Sign In)' : ''}</span>
          <span class="tabular">${fmtKZT(AppState.total_price)}</span>
        </button>
      </div>
    `;
  }

  // SCREEN 07: CART & SMART PICKUP TIMING (WITH EMPTY STATE!)
  else if (AppState.current_screen === 'cart') {
    if (AppState.cart_is_empty) {
      vp.innerHTML = `
        <div class="top-nav-row">
          <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
          <strong>Your cart</strong>
          <span style="width:40px;"></span>
        </div>
        <div class="ui-card" style="margin-top:20px; padding:22px 16px; gap:14px; background:radial-gradient(circle at 20% 10%, rgba(204,255,0,0.12), transparent 55%), var(--bg-surface);">
          <div style="width:48px; height:48px; border-radius:12px; background:var(--bg-elevated); border:1px solid var(--border-subtle); display:flex; align-items:center; justify-content:center; font-size:22px;">🛒</div>
          <div>
            <div class="heading-2">Your cart is empty</div>
            <p class="muted" style="margin-top:4px;">Choose a shake from the bar menu or build one to your exact macros.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <span class="pill pill-success" style="font-size:10.5px;">✓ 0g Lactose Filter</span>
            <span class="pill" style="font-size:10.5px;">Avg pickup &lt;90s</span>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:4px;">
            <button class="btn-primary" onclick="goScreen('menu','Menu')">Explore Bar Menu</button>
            <button class="btn-secondary" onclick="goScreen('builder','Builder')">Build a Shake</button>
          </div>
        </div>
      `;
    } else {
      vp.innerHTML = `
        <div class="top-nav-row">
          <button class="icon-btn" onclick="goScreen('builder','Builder')">&larr;</button>
          <strong>Your cart</strong>
          <span class="pill" style="font-size:10.5px;">📍 Invictus Samal</span>
        </div>
        <div class="ui-card">
          <div class="top-nav-row">
            <strong class="heading-3">${AppState.cart_item_name}</strong>
            <strong class="tabular">${fmtKZT(AppState.cart_total)}</strong>
          </div>
          <div class="muted" style="font-size:11.5px;">${AppState.cart_item_meta}</div>
          <div class="top-nav-row" style="margin-top:4px;">
            <span style="color:var(--text-success); font-size:12px; font-weight:700;">${AppState.cart_kcal} kcal / ${AppState.cart_protein} g protein</span>
            <div style="display:flex; align-items:center; gap:10px;">
              <button class="icon-btn" style="width:36px; height:36px;" onclick="stepCart(-1)">−</button>
              <strong class="tabular">${AppState.cart_qty}</strong>
              <button class="icon-btn" style="width:36px; height:36px;" onclick="stepCart(1)">+</button>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="top-nav-row"><strong class="heading-3">Smart pickup timing</strong><span class="muted" style="font-size:10px;">CHOOSE ONE</span></div>
          ${[
            { id: 'Immediate', label: 'Blend Immediately ~4 min' },
            { id: 'Hold', label: "Hold Until I Tap 'Start Blending'" },
            { id: 'Schedule', label: 'Schedule 20:15' }
          ].map(t => `
            <button class="mod-row ${AppState.pickup_timing === t.id ? 'selected' : ''}" onclick="AppState.pickup_timing='${t.id}'; renderAll()">
              <div style="display:flex; align-items:center; gap:9px;">
                <span class="radio-dot"></span>
                <strong style="font-size:12.5px;">${t.label}</strong>
              </div>
            </button>
          `).join('')}
        </div>

        <div style="display:flex; flex-direction:column; gap:6px;">
          <strong class="heading-3">Payment method</strong>
          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px;">
            ${['Kaspi QR', 'Apple Pay', 'Club Deposit'].map(m => `
              <button class="mod-row ${AppState.payment_method === m ? 'selected' : ''}" style="justify-content:center; padding:8px 4px; font-size:11.5px; font-weight:700;" onclick="AppState.payment_method='${m}'; AppState.payment_error=false; renderAll()">
                ${AppState.payment_method === m ? '✓ ' : ''}${m}
              </button>
            `).join('')}
          </div>
        </div>

        ${AppState.payment_error ? `
          <div class="ui-card" style="background:var(--error-tint); border-color:var(--text-error); color:var(--text-error); font-size:11.5px;">
            <strong>⚠ Payment failed. Try Kaspi QR again or choose another method.</strong>
          </div>
        ` : ''}

        <div style="margin-top:auto; display:flex; flex-direction:column; gap:8px; padding-top:6px;">
          <div class="top-nav-row">
            <span class="muted" style="font-weight:700;">TOTAL (${AppState.payment_method})</span>
            <strong class="heading-2 tabular">${fmtKZT(AppState.cart_total)}</strong>
          </div>
          <button class="btn-primary" onclick="handleCheckout()">Checkout</button>
          <button style="background:none; border:none; color:var(--text-secondary); font-size:11px; cursor:pointer;" onclick="AppState.payment_error=!AppState.payment_error; renderAll()">
            ${AppState.payment_error ? 'Clear Payment Error' : 'Demo: Simulate Payment Error'}
          </button>
        </div>
      `;
    }
  }

  // SCREEN 08: LIVE PICKUP PASS (#B-24)
  else if (AppState.current_screen === 'pass') {
    const isHold = AppState.order_status === 'On Hold' || AppState.order_status.startsWith('Scheduled');
    const isBlending = AppState.order_status.startsWith('Blending');
    const isReady = AppState.order_status.startsWith('Ready');

    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
        <strong>Pickup pass</strong>
        <span class="pill ${isReady ? 'pill-success' : isBlending ? 'pill-info' : 'pill-warn'}">${AppState.order_status}</span>
      </div>
      <div class="ui-card featured" style="text-align:center; padding:18px 14px;">
        <div class="top-nav-row" style="font-size:10px; color:var(--text-secondary); font-weight:700;">
          <span>EXPRESS SHELF</span><span>PICKUP CODE</span>
        </div>
        <div style="font-family:var(--font-display); font-size:46px; font-weight:800; letter-spacing:0.04em; margin:4px 0;">#B-24</div>
        <div class="top-nav-row" style="text-align:left; border-top:1px solid var(--border-subtle); padding-top:10px;">
          <div>
            <strong class="heading-3">${AppState.cart_item_name}</strong>
            <div class="muted" style="font-size:11px;">${AppState.cart_item_meta}</div>
          </div>
          <strong class="tabular">× ${Math.max(1, AppState.cart_qty)}</strong>
        </div>
        <div style="text-align:left; margin-top:4px;">
          <span class="pill pill-success">✓ ${AppState.lactose_free_only ? '0g Lactose Verified' : 'Standard Dairy'} · ${AppState.cart_kcal} kcal / ${AppState.cart_protein}g P</span>
        </div>
      </div>

      <div class="ui-card">
        <div class="top-nav-row"><strong>Pickup progress</strong><span class="muted" style="font-size:10px;">LIVE STATUS</span></div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px; text-align:center; font-size:11px; font-weight:700;">
          <div class="pill ${isHold ? 'pill-warn' : ''}" style="justify-content:center;">🕒 On Hold</div>
          <div class="pill ${isBlending ? 'pill-info' : ''}" style="justify-content:center;">⚡ Blending</div>
          <div class="pill ${isReady ? 'pill-success' : ''}" style="justify-content:center;">✓ Ready</div>
        </div>
        <p class="muted" style="font-size:11.5px; margin-top:4px;">
          ${isReady ? 'Your cold shake is ready on Express Shelf #B-24! Walk past the queue and grab it.' : isBlending ? 'Barista received your trigger! Auto-completing in 3.5 seconds...' : 'Paid via ' + AppState.payment_method + '. Tap below when exiting the locker room.'}
        </p>
      </div>

      <div style="margin-top:auto; display:flex; flex-direction:column; gap:8px;">
        ${isHold ? `<button class="btn-primary" onclick="tapStartBlending()">▶ Tap to Start Blending Now</button>` :
          isBlending ? `<button class="btn-primary" style="background:var(--p-sky-carbs); color:#0F1115;">⚡ Blending at Express Bar (03:45)...</button>` :
          `<button class="btn-primary" style="background:var(--p-emerald-protein); color:#0F1115;" onclick="goScreen('menu','Menu')">✓ Picked Up — Back to Menu</button>`}
        <button class="btn-secondary" onclick="goScreen('admin')">Inspect Ticket in Barista POS &rarr;</button>
      </div>
    `;
  }

  // SCREEN 09: PROFILE, SAVED STACKS & SETTINGS (IRGIMBAYEV ADI!)
  else if (AppState.current_screen === 'profile') {
    const bars = [
      { d: 'M', h: 55 }, { d: 'T', h: 78 }, { d: 'W', h: 48 },
      { d: 'T', h: 86 }, { d: 'F', h: 65 }, { d: 'S', h: 90 }, { d: 'S', h: 44 }
    ];
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
        <strong>Profile</strong>
        <button class="icon-btn" onclick="goScreen('notifications','Profile')" title="Notifications">🔔</button>
      </div>
      <div class="ui-card" style="flex-direction:row; justify-content:space-between; align-items:center;">
        <div style="display:flex; align-items:center; gap:10px;">
          <div style="width:42px; height:42px; border-radius:50%; background:var(--brand-primary); color:var(--brand-on-primary); font-family:var(--font-display); font-weight:800; display:flex; align-items:center; justify-content:center;">IA</div>
          <div>
            <strong class="heading-3">Irgimbayev Adi</strong>
            <div class="muted" style="font-size:11px;">Club member · Invictus Samal</div>
          </div>
        </div>
        <span class="pill pill-success">${AppState.is_logged_in ? 'MEMBER' : 'GUEST'}</span>
      </div>

      <div class="ui-card">
        <div class="top-nav-row"><strong class="heading-3">Saved Custom Stacks</strong><span class="muted" style="font-size:10px;">2 SAVED</span></div>
        <div class="top-nav-row" style="cursor:pointer; padding:4px 0; border-bottom:1px solid var(--border-subtle);" onclick="handleQuickSavedOrder()">
          <div><strong style="font-size:12px;">Double Choc ISO100 + Creatine</strong><div class="muted" style="font-size:10.5px;">235 kcal · 38g protein</div></div>
          <span>&rsaquo;</span>
        </div>
        <div class="top-nav-row" style="cursor:pointer; padding:4px 0;" onclick="openProductDetail('vanilla')">
          <div><strong style="font-size:12px;">Vanilla Recovery</strong><div class="muted" style="font-size:10.5px;">348 kcal · 34g protein</div></div>
          <span>&rsaquo;</span>
        </div>
      </div>

      <div class="ui-card">
        <div class="top-nav-row"><strong class="heading-3">Weekly protein</strong><span style="color:var(--text-success); font-size:11px; font-weight:700;">AVG 35 g / DAY</span></div>
        <div style="display:grid; grid-template-columns:repeat(7,1fr); gap:8px; align-items:end; height:64px; padding-top:4px;">
          ${bars.map(b => `
            <div style="display:flex; flex-direction:column; align-items:center; gap:4px; height:100%; justify-content:flex-end;">
              <div style="width:14px; height:${b.h}%; background:var(--p-emerald-protein); border-radius:4px;"></div>
              <span class="muted" style="font-size:10px;">${b.d}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <strong class="heading-3">Preferences</strong>
      <div class="ui-card" style="gap:10px;">
        <div class="top-nav-row">
          <div><strong style="font-size:12.5px;">🌙 Dark / Light theme</strong><div class="muted" style="font-size:10.5px;">Semantic Variable Mode (${AppState.theme_mode.toUpperCase()})</div></div>
          <button class="switch ${AppState.theme_mode === 'dark' ? 'on' : ''}" onclick="toggleTheme()" aria-label="Toggle Dark or Light Mode"></button>
        </div>
        <div class="top-nav-row" style="border-top:1px solid var(--border-subtle); padding-top:10px;">
          <div><strong style="font-size:12.5px;">✓ Default Lactose-Free Lock</strong><div class="muted" style="font-size:10.5px;">Locks dairy bases in Shake Builder</div></div>
          <button class="switch ${AppState.lactose_free_only ? 'on' : ''}" onclick="toggleLactoseLock()" aria-label="Toggle Lactose Free Lock"></button>
        </div>
      </div>
      <button class="btn-secondary" onclick="goScreen('admin')">Switch to Barista Admin</button>
    `;
  }

  // SCREEN 10: NOTIFICATIONS (WIRED TO PICKUP PASS & BUILDER)
  else if (AppState.current_screen === 'notifications') {
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('profile','Profile')">&larr;</button>
        <strong>Notifications</strong>
        <button class="icon-btn" onclick="goScreen('profile','Profile')">⚙️</button>
      </div>
      <div>
        <div class="kicker">ACTIVITY / CLUB &amp; ORDERS</div>
        <div class="heading-1">In the loop.</div>
      </div>
      ${AppState.notifications.map(n => `
        <div class="ui-card" style="border-left:4px solid ${n.type==='pickup'?'var(--p-emerald-protein)':n.type==='warn'?'var(--p-amber-warning)':'var(--p-electric-volt)'};">
          <div class="top-nav-row" style="font-size:10px; font-weight:700;">
            <span style="color:${n.type==='pickup'?'var(--text-success)':n.type==='warn'?'var(--text-warning)':'var(--text-info)'}; text-transform:uppercase;">${n.type}</span>
            <span class="muted">${n.time}</span>
          </div>
          <strong style="font-size:13px;">${n.title}</strong>
          <p class="muted" style="font-size:11.5px;">${n.body}</p>
          ${n.actionText ? `<button style="background:none; border:none; color:var(--text-success); font-weight:700; font-size:11.5px; text-align:left; cursor:pointer; padding:0;" onclick="goScreen('${n.actionScreen}','${n.actionScreen==='builder'?'Builder':'Cart'}')">${n.actionText}</button>` : ''}
        </div>
      `).join('')}
    `;
  }

  // Bottom Navigation Bar
  if (showBottomNav) {
    nav.innerHTML = `
      <nav class="bottom-nav">
        <button class="nav-tab ${AppState.active_tab==='Menu'?'active':''}" onclick="goScreen('menu','Menu')"><span>🥤</span><span>Menu</span></button>
        <button class="nav-tab ${AppState.active_tab==='Builder'?'active':''}" onclick="goScreen('builder','Builder')"><span>⚡</span><span>Builder</span></button>
        <button class="nav-tab ${AppState.active_tab==='Cart'?'active':''}" onclick="goScreen('cart','Cart')">
          <span>🛒</span><span>Cart</span>
          <span class="cart-badge">${AppState.cart_qty}</span>
        </button>
        <button class="nav-tab ${AppState.active_tab==='Profile'?'active':''}" onclick="goScreen('profile','Profile')"><span>👤</span><span>Profile</span></button>
      </nav>
    `;
  }

  document.getElementById('caffeine-modal').classList.toggle('open', AppState.show_caffeine_modal);
}

/* ==================== BARISTA POS RENDERER (SCREEN 11) ==================== */
function renderAdmin() {
  const activeCount = AppState.orders.filter(o => o.status !== 'Ready').length;
  const onCount = Object.values(AppState.stock).filter(Boolean).length;
  const offCount = Object.values(AppState.stock).length - onCount;

  document.getElementById('admin-active-count').textContent = activeCount;
  document.getElementById('admin-stock-summary').textContent = `${onCount} ON / ${offCount} OFF`;

  const renderCol = (status, elId) => {
    const list = AppState.orders.filter(o => o.status === status);
    document.getElementById(elId).innerHTML = list.length === 0
      ? `<div class="muted" style="font-size:11.5px; text-align:center; padding:16px 4px;">No orders in ${status}</div>`
      : list.map(o => `
        <div class="ui-card ${status==='Blending' ? 'featured' : ''}" style="padding:11px;">
          <div class="top-nav-row">
            <strong class="heading-3">${o.id}</strong>
            <span class="pill ${status==='Ready'?'pill-success':status==='Blending'?'pill-info':'pill-warn'}" style="font-size:10px; padding:2px 7px;">${status}</span>
          </div>
          <strong style="font-size:13px;">${o.title}</strong>
          <div class="muted" style="font-size:11px;">${o.meta}</div>
          ${o.lactoseFree ? '<span class="pill pill-success" style="width:fit-content; font-size:10px;">✓ 0g LACTOSE</span>' : ''}
          ${status === 'On Hold' ? `<button class="btn-secondary" style="min-height:36px; font-size:11.5px;" onclick="baristaAdvanceOrder('${o.id}','Blending')">Start Blending Now &rarr;</button>` : ''}
          ${status === 'Blending' ? `<button class="btn-primary" style="min-height:38px; font-size:12px;" onclick="baristaAdvanceOrder('${o.id}','Ready')">Mark Ready on Shelf</button>` : ''}
          ${status === 'Ready' ? `<div style="color:var(--text-success); font-size:11.5px; font-weight:700;">✓ Completed &amp; Member Notified</div>` : ''}
        </div>
      `).join('');
  };

  renderCol('On Hold', 'col-hold');
  renderCol('Blending', 'col-blending');
  renderCol('Ready', 'col-ready');

  const stockItems = [
    { key: 'almond', name: 'Almond Milk', sub: 'Lactose-free liquid base' },
    { key: 'iso100', name: 'Dymatize ISO100 Choc', sub: 'Hydrolyzed isolate powder' },
    { key: 'creatine', name: 'Creatine Monohydrate', sub: '5g micronized booster' },
    { key: 'pistachio', name: 'Pistachio Whey', sub: 'Seasonal concentrate' }
  ];
  document.getElementById('stock-list').innerHTML = stockItems.map(item => {
    const isOn = AppState.stock[item.key];
    return `
      <div class="top-nav-row" style="padding:8px 0; border-bottom:1px solid var(--border-subtle);">
        <div>
          <strong style="font-size:12px;">${item.name}</strong>
          <div style="font-size:10.5px; color:${isOn ? 'var(--text-success)' : 'var(--text-warning)'};">
            ${isOn ? 'Available' : 'Disabled in Member App'}
          </div>
        </div>
        <button class="switch ${isOn ? 'on' : ''}" onclick="baristaToggleStock('${item.key}')"></button>
      </div>
    `;
  }).join('');
}

/* ==================== LIVE VARIABLES INSPECTOR ==================== */
function renderVarsPanel() {
  const rows = [
    ['selected_product', AppState.selected_product_name],
    ['total_kcal (Builder)', AppState.total_kcal + ' kcal'],
    ['total_protein', AppState.total_protein + ' g'],
    ['total_price (Builder)', fmtKZT(AppState.total_price)],
    ['cart_is_empty', AppState.cart_is_empty],
    ['cart_qty', AppState.cart_qty],
    ['cart_total', fmtKZT(AppState.cart_total)],
    ['is_logged_in', AppState.is_logged_in],
    ['lactose_free_only', AppState.lactose_free_only],
    ['creatine_added', AppState.creatine_added],
    ['banana_added', AppState.banana_added],
    ['show_caffeine_modal', AppState.show_caffeine_modal],
    ['pickup_timing', AppState.pickup_timing],
    ['payment_method', AppState.payment_method],
    ['order_status', AppState.order_status],
    ['Semantic Mode', AppState.theme_mode.toUpperCase()]
  ];
  document.getElementById('vars-list').innerHTML = rows.map(([k, v]) => {
    const cls = typeof v === 'boolean' ? (v ? 'var-bool-true' : 'var-bool-false') : 'var-val';
    return `<div class="var-row"><span>${k}</span><span class="${cls}">${v}</span></div>`;
  }).join('');
}

function renderAll() {
  renderPhone();
  renderAdmin();
  renderVarsPanel();
}

recalcBuilder();
renderAll();
