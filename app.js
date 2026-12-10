/* ==========================================================================
   MacroBar Interactive State Engine — 1:1 Mirror of Figma AppState Variables
   ========================================================================== */

const AppState = {
  // Exact Figma AppState Collection (14 Variables + Polish Extensions)
  total_kcal: 210,
  total_protein: 39,
  total_carbs: 5,
  total_fat: 4,
  total_price: 2700,
  cart_qty: 0,
  is_logged_in: false,
  lactose_free_only: true,
  creatine_added: true,
  banana_added: false,
  caffeine_added: false,
  show_caffeine_modal: false,
  selected_role: 'Guest',        // 'Guest' | 'Member' | 'Barista'
  order_status: 'On Hold',       // 'On Hold' | 'Blending (03:45)' | 'Ready at Shelf #B-24'
  active_tab: 'Menu',            // 'Menu' | 'Builder' | 'Cart' | 'Profile'

  // Additional UI State (Prototype UI + Barista Sync)
  current_screen: 'landing',
  theme_mode: 'dark',            // 'dark' | 'light'
  goal_filter: 'Muscle Gain',
  liquid_base: 'almond',         // 'almond' | 'water' | 'whole'
  protein_scoops: '1.5',         // '1.0' | '1.5'
  pickup_timing: 'Hold',         // 'Immediate' | 'Hold' | 'Schedule'
  payment_method: 'Kaspi QR',    // 'Kaspi QR' | 'Apple Pay' | 'Club Deposit'
  payment_error: false,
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
    { id: '#B-19', title: 'Vanilla Whey + Banana', meta: '1 Scoop · Skim Milk', lactoseFree: false, status: 'Ready' }
  ],

  notifications: [
    { type: 'pickup', time: 'NOW', title: 'Order #B-24 Ready at Express Shelf', body: 'Your shake is cold and waiting at Invictus Samal Bar.' },
    { type: 'warn', time: '12 MIN AGO', title: 'Almond Milk Low — 1-Tap Oat Milk Swap', body: 'Review free lactose-free substitute before your next blend.' },
    { type: 'bonus', time: 'TODAY', title: '+120 Club Bonus Points Earned', body: 'Added automatically from your latest MacroBar express order.' }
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
  { id: 'choc', goal: 'Muscle Gain', featured: true, name: 'Double Choc ISO100 + Creatine', sub: 'Dymatize Hydrolyzed Isolate · Almond Milk', kcal: 235, p: 38, c: 12, f: 4, price: 2450, lactoseFree: true },
  { id: 'cocoa', goal: 'Muscle Gain', featured: false, name: 'Cocoa Performance', sub: 'Cocoa whey isolate · coffee · banana', kcal: 389, p: 38, c: 39, f: 9, price: 2890, lactoseFree: true },
  { id: 'berry', goal: 'Cut <210 kcal', featured: false, name: 'Berry Clear Isolate', sub: 'Rule 1 Clear Isolate · Cold Water · 0g Sugar', kcal: 130, p: 27, c: 4, f: 0.5, price: 1950, lactoseFree: true },
  { id: 'vanilla', goal: 'Pre-Workout', featured: false, name: 'Vanilla Espresso Boost', sub: 'Isolate + 1 Espresso Shot + Creatine', kcal: 195, p: 26, c: 11, f: 2, price: 2490, lactoseFree: true }
];

function recalcShake() {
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

  AppState.total_kcal = Math.round(kcal);
  AppState.total_protein = Math.round(p);
  AppState.total_carbs = Math.round(c);
  AppState.total_fat = Math.round(f);
  const qty = Math.max(1, AppState.cart_qty);
  AppState.total_price = unitPrice * qty;
}

function getUnitPrice() {
  const qty = Math.max(1, AppState.cart_qty);
  return Math.round(AppState.total_price / qty);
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

/* ==================== INTERACTIVE ACTIONS (FIGMA CONDITIONALS) ==================== */
function handleAddToCartFromBuilder() {
  // Conditional Gate: IF is_logged_in == false -> Navigate to 02_Auth_Login_SignUp
  if (!AppState.is_logged_in) {
    AppState.pending_checkout = true;
    goScreen('auth');
    return;
  }
  AppState.cart_qty = Math.max(1, AppState.cart_qty + 1);
  recalcShake();
  goScreen('cart', 'Cart');
}

function handleQuickSavedOrder() {
  AppState.liquid_base = 'almond';
  AppState.protein_scoops = '1.5';
  AppState.creatine_added = true;
  AppState.banana_added = false;
  if (!AppState.is_logged_in) {
    AppState.pending_checkout = true;
    goScreen('auth');
    return;
  }
  AppState.cart_qty = 1;
  recalcShake();
  goScreen('cart', 'Cart');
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
  if (AppState.pending_checkout) {
    AppState.pending_checkout = false;
    AppState.cart_qty = Math.max(1, AppState.cart_qty);
    recalcShake();
    goScreen('cart', 'Cart');
  } else {
    goScreen('menu', 'Menu');
  }
}

function setBase(key) {
  if (key === 'whole' && AppState.lactose_free_only) return;
  if (key === 'almond' && !AppState.stock.almond) return;
  AppState.liquid_base = key;
  recalcShake();
  renderAll();
}

function setScoops(val) {
  AppState.protein_scoops = val;
  recalcShake();
  renderAll();
}

function toggleCreatine() {
  if (!AppState.stock.creatine) return;
  AppState.creatine_added = !AppState.creatine_added;
  recalcShake();
  renderAll();
}

function toggleBanana() {
  AppState.banana_added = !AppState.banana_added;
  recalcShake();
  renderAll();
}

function triggerCaffeine() {
  if (!AppState.caffeine_added) {
    AppState.show_caffeine_modal = true;
    renderAll();
  } else {
    AppState.caffeine_added = false;
    recalcShake();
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
  recalcShake();
  renderAll();
}

function toggleLactoseLock() {
  AppState.lactose_free_only = !AppState.lactose_free_only;
  if (AppState.lactose_free_only && AppState.liquid_base === 'whole') {
    AppState.liquid_base = AppState.stock.almond ? 'almond' : 'water';
  }
  recalcShake();
  renderAll();
}

function stepCart(delta) {
  const next = AppState.cart_qty + delta;
  if (next < 1) return;
  AppState.cart_qty = next;
  recalcShake();
  renderAll();
}

function handleCheckout() {
  if (AppState.payment_error) {
    renderAll();
    return;
  }
  AppState.cart_qty = Math.max(1, AppState.cart_qty);
  recalcShake();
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
    o.status = newBaristaStatus;
    o.meta = `${AppState.protein_scoops} Scoops${AppState.creatine_added ? ' · +5g Creatine' : ''}${AppState.banana_added ? ' · +Half Banana' : ''} · ${BASE_DATA[AppState.liquid_base].name}`;
    o.lactoseFree = AppState.liquid_base !== 'whole';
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
        body: 'Walk straight to Express Shelf #B-24 — zero queue wait.'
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
        body: 'Pick up your verified lactose-free shake at Express Shelf.'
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
      body: 'Auto-switched your shake builder base to Filtered Water (+0 ₸).'
    });
  }
  if (itemKey === 'creatine' && !AppState.stock.creatine) {
    AppState.creatine_added = false;
  }
  recalcShake();
  renderAll();
}

/* ==================== RENDERERS ==================== */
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
      <div style="background:linear-gradient(135deg,#132217 0%,#0F1115 65%,#1F2B0D 100%); border:1px solid var(--border-subtle); border-radius:16px; padding:22px 16px; text-align:center; position:relative;">
        <div style="font-size:58px; line-height:1; filter:drop-shadow(0 0 18px rgba(204,255,0,0.45));">🥤</div>
        <div style="margin-top:10px; display:flex; justify-content:space-between; font-size:9.5px; color:#CCFF00; font-weight:700; letter-spacing:0.06em;">
          <span>THE POST-WORKOUT PIT STOP</span><span>ALMATY, KZ</span>
        </div>
      </div>
      <div>
        <div class="heading-1">Zero Queue.<br/><span style="color:var(--brand-primary); background:var(--brand-on-primary); padding:0 4px; border-radius:4px;">Exact Macros.</span></div>
        <p class="muted" style="margin-top:6px;">Build your shake to the gram. Pre-order from the gym floor and pick it up cold on your terms.</p>
      </div>
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px;">
        <div class="ui-card" style="padding:10px 6px; text-align:center; gap:3px;">
          <span style="font-size:14px;">⚡</span>
          <strong style="font-size:11px;">&lt;90s Pickup</strong>
        </div>
        <div class="ui-card" style="padding:10px 6px; text-align:center; gap:3px;">
          <span style="font-size:14px;">✓</span>
          <strong style="font-size:11px;">100% Macro</strong>
        </div>
        <div class="ui-card" style="padding:10px 6px; text-align:center; gap:3px;">
          <span style="font-size:14px;">🛡️</span>
          <strong style="font-size:11px;">0g Lactose</strong>
        </div>
      </div>
      <div style="margin-top:auto; display:flex; flex-direction:column; gap:8px; padding-top:8px;">
        <button class="btn-primary" onclick="goScreen('menu','Menu')">Explore Bar Menu &rarr;</button>
        <button class="btn-secondary" onclick="goScreen('auth')">Sign In</button>
      </div>
    `;
  }

  // SCREEN 02: AUTH LOGIN / SIGNUP (WITH REAL ERROR STATE)
  else if (AppState.current_screen === 'auth') {
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('landing')">&larr;</button>
        <strong style="font-family:var(--font-display);">MacroBar</strong>
        <span style="width:40px;"></span>
      </div>
      <div>
        <div class="kicker" style="color:${AppState.auth_error ? 'var(--text-error)' : 'var(--brand-primary)'};">
          ${AppState.auth_error ? 'ACCESS / CHECK YOUR DETAILS' : 'ACCESS / INVICTUS SAMAL'}
        </div>
        <div class="heading-1" style="margin-top:3px;">Sign in to MacroBar</div>
        <p class="muted" style="margin-top:4px;">${AppState.pending_checkout ? 'Sign in to complete your order — your custom shake draft is saved!' : 'Use your mobile number or email to access saved stacks and live pickup.'}</p>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <button class="btn-primary" style="min-height:42px; font-size:12.5px;">👤 Club Member</button>
        <button class="btn-secondary" style="min-height:42px; font-size:12.5px;" onclick="goScreen('admin')">⚡ Barista POS</button>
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
        <span class="muted">Test error state by typing wrong OTP</span>
        <button style="background:none; border:none; color:var(--text-info); font-weight:700; cursor:pointer;" onclick="document.getElementById('auth-otp').value='000000'; submitLogin('Member')">Simulate Error</button>
      </div>
      <div class="ui-card" style="padding:10px 12px; font-size:11.5px; color:var(--text-success); background:var(--success-tint); border-color:var(--text-success);">
        🛡️ Secure sign-in with one-time SMS code · Zero card data stored
      </div>
      <div style="margin-top:auto; padding-top:8px;">
        <button class="btn-primary" onclick="submitLogin('Member')">Sign In &amp; Continue</button>
      </div>
    `;
  }

  // SCREEN 03: HOME BAR MENU
  else if (AppState.current_screen === 'menu') {
    const filtered = READY_SHAKES.filter(s => AppState.goal_filter === 'All' || s.goal === AppState.goal_filter || s.featured);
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
        <button class="icon-btn" title="Notifications" onclick="goScreen('notifications','Menu')">🔔</button>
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
          <strong class="tabular" style="color:var(--brand-primary); background:var(--brand-on-primary); padding:1px 5px; border-radius:4px;">2,450 ₸</strong>
        </div>
        <div class="muted" style="font-size:11.5px;">Saved recipe · Dymatize Isolate + 5g Creatine · Almond Milk</div>
        <div class="top-nav-row" style="font-size:11.5px; font-weight:700;">
          <span style="color:var(--text-success);">P: 38g</span>
          <span style="color:var(--text-info);">C: 12g</span>
          <span style="color:var(--text-warning);">F: 4g</span>
          <span>235 kcal</span>
        </div>
        <div class="seg-track">
          <div style="width:68%; background:var(--p-emerald-protein);"></div>
          <div style="width:22%; background:var(--p-sky-carbs);"></div>
          <div style="width:10%; background:var(--p-amber-warning);"></div>
        </div>
        <button class="btn-primary" style="min-height:44px;" onclick="handleQuickSavedOrder()">+ Order saved stack (1-Tap)</button>
      </div>
      <div class="top-nav-row" style="margin-top:2px;"><strong style="font-size:12.5px;">Ready-made shakes</strong><span class="muted" style="font-size:10.5px;">${filtered.length} AVAILABLE</span></div>
      ${filtered.filter(s => !s.featured).map(s => `
        <div class="ui-card" style="cursor:pointer; flex-direction:row; justify-content:space-between; align-items:center;" onclick="goScreen('detail','Menu')">
          <div>
            <div class="heading-3" style="font-size:13.5px;">${s.name}</div>
            <div class="muted" style="font-size:11px;">${s.kcal} kcal · ${s.p}g protein · ${s.goal}</div>
          </div>
          <strong class="tabular" style="font-size:13.5px;">${fmtKZT(s.price)} &rsaquo;</strong>
        </div>
      `).join('')}
    `;
  }

  // SCREEN 04: PRODUCT DETAIL
  else if (AppState.current_screen === 'detail') {
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
        <strong>Shake details</strong>
        <span class="pill pill-success">0g Lactose</span>
      </div>
      <div style="background:linear-gradient(135deg,#2B1C14,#0F1115); border:1px solid var(--border-subtle); border-radius:14px; padding:24px; text-align:center;">
        <div style="font-size:52px;">🍫🥤</div>
        <div class="kicker" style="margin-top:6px;">02 / PERFORMANCE BLEND</div>
      </div>
      <div class="top-nav-row">
        <div>
          <div class="heading-2">Cocoa Performance</div>
          <div class="muted" style="font-size:11.5px;">Cocoa whey isolate · coffee · half banana</div>
        </div>
        <strong class="heading-2 tabular" style="color:var(--text-warning);">2,890 ₸</strong>
      </div>
      <div class="ui-card">
        <div class="top-nav-row"><strong>Macro breakdown</strong><strong class="tabular">389 kcal</strong></div>
        <div style="display:flex; flex-direction:column; gap:6px; font-size:11.5px;">
          <div><div class="top-nav-row"><span>Protein</span><strong style="color:var(--text-success);">38 g</strong></div><div class="seg-track"><div style="width:76%; background:var(--p-emerald-protein);"></div></div></div>
          <div><div class="top-nav-row"><span>Carbs</span><strong style="color:var(--text-info);">39 g</strong></div><div class="seg-track"><div style="width:65%; background:var(--p-sky-carbs);"></div></div></div>
          <div><div class="top-nav-row"><span>Fat</span><strong style="color:var(--text-warning);">9 g</strong></div><div class="seg-track"><div style="width:24%; background:var(--p-amber-warning);"></div></div></div>
        </div>
      </div>
      <div class="input-group">
        <label class="input-label">Protein brand</label>
        <select class="ui-select">
          <option>⚡ Dymatize ISO100 (Hydrolyzed)</option>
          <option>Optimum Nutrition Gold Standard</option>
          <option>Rule 1 Clear Isolate</option>
        </select>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:auto;">
        <button class="btn-secondary" onclick="goScreen('builder','Builder')">Customize Recipe</button>
        <button class="btn-primary" onclick="handleAddToCartFromBuilder()">Add to Cart</button>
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
        <button class="pill ${AppState.lactose_free_only ? 'pill-success' : ''}" onclick="toggleLactoseLock()">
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
            <div><strong style="font-size:12.5px;">Almond Milk</strong><div class="muted" style="font-size:10.5px;">${almondOut ? 'Out of stock (Barista toggled OFF)' : '+250 ₸ · 45 kcal · 0g Lactose'}</div></div>
          </div>
          ${almondOut ? '<span style="color:var(--text-error); font-size:10.5px; font-weight:700;">OUT</span>' : ''}
        </button>
        <button class="mod-row ${AppState.liquid_base==='water' ? 'selected' : ''}" onclick="setBase('water')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">Filtered Water</strong><div class="muted" style="font-size:10.5px;">+0 ₸ · 0 kcal · Fast absorption</div></div>
          </div>
        </button>
        <button class="mod-row ${AppState.liquid_base==='whole' ? 'selected' : ''} ${wholeLocked ? 'disabled' : ''}" onclick="setBase('whole')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">Whole Milk</strong><div class="muted" style="font-size:10.5px;">${wholeLocked ? 'Locked by Lactose-Free Lock' : '+150 ₸ · 120 kcal · Contains dairy'}</div></div>
          </div>
          ${wholeLocked ? '<span>🔒</span>' : ''}
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <div class="input-label">02 Protein Source (Dymatize ISO100)</div>
        <button class="mod-row ${AppState.protein_scoops==='1.0' ? 'selected' : ''}" onclick="setScoops('1.0')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">1 Scoop / 25g P</strong><div class="muted" style="font-size:10.5px;">1,600 ₸ · 110 kcal</div></div>
          </div>
        </button>
        <button class="mod-row ${AppState.protein_scoops==='1.5' ? 'selected' : ''}" onclick="setScoops('1.5')">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="radio-dot"></span>
            <div><strong style="font-size:12.5px;">1.5 Scoops / 38g P</strong><div class="muted" style="font-size:10.5px;">2,150 ₸ · 165 kcal</div></div>
          </div>
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <div class="input-label">03 Supplement Boosters</div>
        <button class="mod-row ${AppState.creatine_added ? 'selected' : ''} ${creatineOut ? 'disabled' : ''}" onclick="toggleCreatine()">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="check-box">${AppState.creatine_added ? '✓' : ''}</span>
            <div><strong style="font-size:12.5px;">+5g Creatine</strong><div class="muted" style="font-size:10.5px;">${creatineOut ? 'Out of stock' : '+300 ₸ · Micronized Monohydrate'}</div></div>
          </div>
        </button>
        <button class="mod-row ${AppState.banana_added ? 'selected' : ''}" onclick="toggleBanana()">
          <div style="display:flex; align-items:center; gap:9px;">
            <span class="check-box">${AppState.banana_added ? '✓' : ''}</span>
            <div><strong style="font-size:12.5px;">+Half Banana</strong><div class="muted" style="font-size:10.5px;">+250 ₸ · +55 kcal · +13g Carbs</div></div>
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

    // Sticky Live Macro Dock
    dock.innerHTML = `
      <div class="macro-dock">
        <div class="macro-grid-4">
          <div><div class="macro-lbl">Energy</div><div class="macro-val">${AppState.total_kcal} kcal</div></div>
          <div><div class="macro-lbl">Protein</div><div class="macro-val" style="color:var(--text-success);">${AppState.total_protein} g</div></div>
          <div><div class="macro-lbl">Carbs</div><div class="macro-val" style="color:var(--text-info);">${AppState.total_carbs} g</div></div>
          <div><div class="macro-lbl">Fat</div><div class="macro-val" style="color:var(--text-warning);">${AppState.total_fat} g</div></div>
        </div>
        <button class="btn-primary space-between" onclick="handleAddToCartFromBuilder()">
          <span>Add to Cart ${!AppState.is_logged_in ? '(Sign In Gate)' : ''}</span>
          <span class="tabular">${fmtKZT(getUnitPrice())}</span>
        </button>
      </div>
    `;
  }

  // SCREEN 07: CART & SMART PICKUP TIMING
  else if (AppState.current_screen === 'cart') {
    const qty = Math.max(1, AppState.cart_qty);
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('builder','Builder')">&larr;</button>
        <strong>Your cart</strong>
        <span class="pill" style="font-size:10.5px;">📍 Invictus Samal</span>
      </div>
      <div class="ui-card">
        <div class="top-nav-row">
          <strong class="heading-3">Custom ISO100 shake</strong>
          <strong class="tabular">${fmtKZT(AppState.total_price)}</strong>
        </div>
        <div class="muted" style="font-size:11.5px;">
          ${BASE_DATA[AppState.liquid_base].name} · ${AppState.protein_scoops} scoops ISO100
          ${AppState.creatine_added ? ' · <span style="color:var(--text-success);">+5g Creatine</span>' : ''}
          ${AppState.banana_added ? ' · <span style="color:var(--text-info);">+Half Banana</span>' : ''}
        </div>
        <div class="top-nav-row" style="margin-top:4px;">
          <span style="color:var(--text-success); font-size:12px; font-weight:700;">${AppState.total_kcal} kcal / ${AppState.total_protein}g protein</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <button class="icon-btn" style="width:36px; height:36px;" onclick="stepCart(-1)">−</button>
            <strong class="tabular">${qty}</strong>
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
          <strong>⚠ Payment Declined (${AppState.payment_method})</strong>
          <span>Insufficient balance. Try switching to Club Deposit or retry Kaspi QR.</span>
        </div>
      ` : ''}

      <div style="margin-top:auto; display:flex; flex-direction:column; gap:8px; padding-top:6px;">
        <div class="top-nav-row">
          <span class="muted" style="font-weight:700;">TOTAL (${AppState.payment_method})</span>
          <strong class="heading-2 tabular">${fmtKZT(AppState.total_price)}</strong>
        </div>
        <button class="btn-primary" onclick="handleCheckout()">Checkout &rarr;</button>
        <button style="background:none; border:none; color:var(--text-secondary); font-size:11px; cursor:pointer;" onclick="AppState.payment_error=!AppState.payment_error; renderAll()">
          ${AppState.payment_error ? 'Clear Payment Error' : 'Demo: Simulate Payment Error'}
        </button>
      </div>
    `;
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
            <strong class="heading-3">Custom ISO100 shake</strong>
            <div class="muted" style="font-size:11px;">${BASE_DATA[AppState.liquid_base].name} · ${AppState.protein_scoops} scoops ISO100</div>
          </div>
          <strong class="tabular">× ${Math.max(1, AppState.cart_qty)}</strong>
        </div>
        <div style="text-align:left; margin-top:4px;">
          <span class="pill pill-success">✓ ${AppState.liquid_base !== 'whole' ? '0g Lactose Verified' : 'Contains Dairy'} · ${AppState.total_kcal} kcal / ${AppState.total_protein}g P</span>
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
          ${isReady ? 'Your cold shake is waiting on Express Shelf #B-24! Walk past the queue and grab it.' : isBlending ? 'Barista received your trigger! Auto-completing in 3.5 seconds for demo...' : 'Paid via ' + AppState.payment_method + '. Tap below when exiting the locker room.'}
        </p>
      </div>

      <div style="margin-top:auto; display:flex; flex-direction:column; gap:8px;">
        ${isHold ? `<button class="btn-primary" onclick="tapStartBlending()">▶ Tap to Start Blending Now (4m)</button>` :
          isBlending ? `<button class="btn-primary" style="background:var(--p-sky-carbs); color:#0F1115;">⚡ Blending at Express Bar (03:45)...</button>` :
          `<button class="btn-primary" style="background:var(--p-emerald-protein); color:#0F1115;" onclick="goScreen('menu','Menu')">✓ Picked Up — Back to Menu</button>`}
        <button class="btn-secondary" onclick="goScreen('admin')">Inspect Ticket in Barista POS &rarr;</button>
      </div>
    `;
  }

  // SCREEN 09: PROFILE, SAVED STACKS & SETTINGS (THEME SWITCHER)
  else if (AppState.current_screen === 'profile') {
    const bars = [
      { d: 'M', h: 55 }, { d: 'T', h: 78 }, { d: 'W', h: 48 },
      { d: 'T', h: 86 }, { d: 'F', h: 65 }, { d: 'S', h: 90 }, { d: 'S', h: 44 }
    ];
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
        <strong>Profile</strong>
        <button class="icon-btn" onclick="goScreen('notifications','Profile')">🔔</button>
      </div>
      <div class="ui-card" style="flex-direction:row; justify-content:space-between; align-items:center;">
        <div style="display:flex; align-items:center; gap:10px;">
          <div style="width:42px; height:42px; border-radius:50%; background:var(--brand-primary); color:var(--brand-on-primary); font-family:var(--font-display); font-weight:800; display:flex; align-items:center; justify-content:center;">AS</div>
          <div>
            <strong class="heading-3">Ayan Sadykov</strong>
            <div class="muted" style="font-size:11px;">Club member · Invictus Samal</div>
          </div>
        </div>
        <span class="pill pill-success">${AppState.is_logged_in ? 'MEMBER' : 'GUEST'}</span>
      </div>

      <div class="ui-card">
        <div class="top-nav-row"><strong class="heading-3">Weekly protein</strong><span style="color:var(--text-success); font-size:11px; font-weight:700;">AVG 35 g / DAY</span></div>
        <div style="display:grid; grid-template-columns:repeat(7,1fr); gap:8px; align-items:end; height:74px; padding-top:6px;">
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
          <div><strong style="font-size:12.5px;">🌙 Dark / Light theme</strong><div class="muted" style="font-size:10.5px;">Switches Semantic Variable Mode (${AppState.theme_mode.toUpperCase()})</div></div>
          <button class="switch ${AppState.theme_mode === 'dark' ? 'on' : ''}" onclick="toggleTheme()" aria-label="Toggle Dark or Light Mode"></button>
        </div>
        <div class="top-nav-row" style="border-top:1px solid var(--border-subtle); padding-top:10px;">
          <div><strong style="font-size:12.5px;">✓ Default Lactose-Free Lock</strong><div class="muted" style="font-size:10.5px;">Locks dairy bases in Shake Builder</div></div>
          <button class="switch ${AppState.lactose_free_only ? 'on' : ''}" onclick="toggleLactoseLock()" aria-label="Toggle Lactose Free Lock"></button>
        </div>
      </div>
      <button class="btn-secondary" onclick="goScreen('admin')">⚡ Switch to Barista Admin POS</button>
    `;
  }

  // SCREEN 10: NOTIFICATIONS
  else if (AppState.current_screen === 'notifications') {
    vp.innerHTML = `
      <div class="top-nav-row">
        <button class="icon-btn" onclick="goScreen('menu','Menu')">&larr;</button>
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

  // Modal Overlay (06_Safety_Warning_Modal)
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
            ${isOn ? 'Available in Member App' : 'Disabled in Member App'}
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
    ['total_kcal', AppState.total_kcal + ' kcal'],
    ['total_protein', AppState.total_protein + ' g'],
    ['total_carbs', AppState.total_carbs + ' g'],
    ['total_fat', AppState.total_fat + ' g'],
    ['total_price', fmtKZT(AppState.total_price)],
    ['cart_qty', AppState.cart_qty],
    ['is_logged_in', AppState.is_logged_in],
    ['lactose_free_only', AppState.lactose_free_only],
    ['creatine_added', AppState.creatine_added],
    ['banana_added', AppState.banana_added],
    ['show_caffeine_modal', AppState.show_caffeine_modal],
    ['selected_role', AppState.selected_role],
    ['order_status', AppState.order_status],
    ['pickup_timing', AppState.pickup_timing],
    ['payment_method', AppState.payment_method],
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

// Initial Boot
recalcShake();
renderAll();
