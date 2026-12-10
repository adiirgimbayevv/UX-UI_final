# Figma Handoff Guide for Ydyrys Yertis — MacroBar Final Project (Stages 4, 5 & 6)

**Project:** **MacroBar** — Pre-Order, Real-Time Macro Customization & Smart Bar Queue App  
**Team:** Irgimbayev Adi (Stages 1–3, Stage 7 Code/Deploy, Defense) & **Ydyrys Yertis (Stages 4–6 Figma UI Kit, High-Fi Screens & Variables Prototype)**  
**Goal:** Build **40/100 points** directly inside **ONE organized Figma file** (`MacroBar — Final UI/UX Project`), strictly aligned with Stages 1–3 and ready for Stage 7 Design-to-Code!

> **Important Rule for Defense (Section 9):** Static screenshots are NOT enough. During defense, we must click **Play ▶** in Figma and demonstrate live **Figma Variables**, conditional logic (`If/Else`), and Light/Dark mode switching.  
> **Check First:** Make sure the file is in a **Figma for Education** (free student plan) team so **Variable Modes (`Light / Dark`)** and **Conditionals** work!

---

## 0. Figma File Organization (Create These 6 Pages)
Name the file: **`MacroBar — Final UI/UX Project`** (Share setting: *Anyone with the link can view* + Adi as *Can edit*).

1. `01 • Cover & Brief` *(Cover thumbnail + key KPIs from Stage 1)*
2. `02 • JTBD & User Flows` *(Paste/import screenshots of Stage 2 JTBD & Stage 3 User Flows)*
3. `03 • UI Kit / Design System` *(Stage 4 — 10 pts)*
4. `04 • High-Fi UI Screens` *(Stage 5 — 15 pts)*
5. `05 • Interactive Prototype` *(Stage 6 — 15 pts)*
6. `06 • Variables & Logic Map` *(Documentation table of all Variables for the jury)*

---

## 1. Exact Design Tokens (Must Match Stage 7 Code 1:1!)

### A. Color Palette & Variable Collections
Create **2 Color Collections** in Figma **Local Variables**:

**Collection 1: `Primitives`** *(turn off scopes so only Semantic tokens are applied to layers!)*
- `obsidian/950`: `#0F1115`
- `slate/900`: `#181B22`
- `slate/800`: `#222630`
- `slate/700`: `#2E3440`
- `light/50`: `#F8FAFC`
- `light/0`: `#FFFFFF`
- `light/200`: `#E2E8F0`
- `volt/400`: `#CCFF00` *(Primary Brand CTA)*
- `volt/700`: `#65A30D` *(Primary Accent for Light Mode contrast)*
- `sky/400`: `#38BDF8` *(Secondary / Carbs / Info)*
- `emerald/500`: `#10B981` *(Success / Protein / Lactose-Free)*
- `amber/500`: `#F59E0B` *(Warning / Fats / Caffeine Alert)*
- `coral/500`: `#EF4444` *(Error / Allergen Danger)*
- `gray/400`: `#9CA3AF`
- `gray/600`: `#475569`

**Collection 2: `Semantic`** *(2 Modes/Columns: `Dark` | `Light`)*
| Semantic Token Name | `Dark` Mode Alias | `Light` Mode Alias | Role |
| :--- | :--- | :--- | :--- |
| `bg/page` | `obsidian/950` | `light/50` | Screen background |
| `bg/surface` | `slate/900` | `light/0` | Cards, inputs, sheets |
| `bg/elevated` | `slate/800` | `light/200` | Sticky macro dock, modals |
| `border/subtle` | `slate/700` | `light/200` | Card/input borders |
| `text/primary` | `light/0` | `obsidian/950` | Headings & primary labels |
| `text/secondary` | `gray/400` | `gray/600` | Subtitles & helper text |
| `brand/primary` | `volt/400` | `obsidian/950` | Primary button fill |
| `brand/on-primary` | `obsidian/950` | `volt/400` | Primary button text (WCAG AAA) |
| `brand/secondary` | `sky/400` | `sky/400` | Secondary accent / Carbs |
| `semantic/success` | `emerald/500` | `emerald/500` | Protein / Safe / Ready |
| `semantic/warning` | `amber/500` | `amber/500` | Fats / Evening Caffeine |
| `semantic/error` | `coral/500` | `coral/500` | Validation / Allergen / Out of Stock |
| `semantic/info` | `sky/400` | `sky/400` | System notifications / Barista POS |

### B. Typography Styles (Create as Figma Text Styles)
- **Font Family:** `Plus Jakarta Sans` (Headings & Macro Numbers) + `Inter` (Body, Inputs, Labels)
- `Heading / H1`: Plus Jakarta Sans Bold `24px / 30px`
- `Heading / H2`: Plus Jakarta Sans Bold `18px / 24px`
- `Heading / H3`: Plus Jakarta Sans SemiBold `15px / 20px`
- `Metric / Tabular`: Plus Jakarta Sans ExtraBold `16px / 20px` *(enable Tabular Figures in OpenType settings so live numbers don't jump!)*
- `Body / Regular`: Inter Regular `14px / 20px`
- `Body / Medium`: Inter Medium `14px / 20px`
- `Caption / Label`: Inter SemiBold `12px / 16px`

### C. Design Rules (Show Visually on Page `03 • UI Kit`)
- **Spacing Scale (Number Variables):** `4, 8, 12, 16, 20, 24, 32 px`
- **Grid System:** Mobile `393 × 852 px` (`4 columns`, `16px margin`, `12px gutter`); Barista Admin Tablet/Desktop `1280 × 800 px` (`12 columns`, `24px margin`, `16px gutter`).
- **Border Radius (Number Variables):** `sm: 8px`, `md: 12px`, `lg: 18px`, `pill: 999px`.
- **Shadows (Effect Styles):** `Elevation/Card` (`0 4px 16px rgba(0,0,0,0.25)`), `Elevation/Modal` (`0 16px 40px rgba(0,0,0,0.50)`).
- **Accessibility Rule:** Minimum touch target **`48 × 48 px`** on all buttons, steppers, and modifier cards (WCAG 2.2 AA).

---

## 2. STAGE 4 Checklist — UI Kit / Design System (10 pts)

Build ALL **9 required Component Sets** using **Figma Components + Variants + Auto Layout** and bind them to `Semantic` variables:

1. **Buttons (`Component: Button`):**
   - `Type`: `Primary (Volt)` | `Secondary (Outline)` | `Ghost` | `Danger`
   - `State`: **`Default` | `Hover` | `Active` | `Disabled` | `Error`** *(all 5 states required!)*
2. **Input Fields (`Component: InputField`):**
   - `State`: `Default` | `Hover` | `Active/Focused` | `Disabled` | `Error` *(red border + inline error message like "Invalid phone or wrong SMS code")*
3. **Dropdowns (`Component: Dropdown`):**
   - Examples: *Gym Club Selector* (`Invictus Samal`, `World Class`, `Hero's Journey`) & *Protein Brand Selector* (`Dymatize ISO100`, `Optimum Nutrition`, `Rule 1`)
   - `State`: `Closed` | `Open` | `Disabled`
4. **Checkboxes (`Component: Checkbox`):**
   - `State`: `Unchecked` | `Checked` | `Disabled` (used for *Save to My Stacks*, *Remember Allergen Lock*)
5. **Radio Buttons (`Component: RadioOption`):**
   - `State`: `Unselected` | `Selected` | `Disabled` (used for *Smart Pickup Timing*: Blend Immediately / Hold Until I Tap / Schedule Time)
6. **Cards (`Component: ProductCard`, `ModifierCard`, `BaristaTicketCard`):**
   - `ProductCard`: `Variant = Default | Featured` (with live P/C/F segmented progress bar)
   - `ModifierCard`: `State = Default | Selected | OutOfStock (Disabled)`
   - `BaristaTicketCard`: `Status = OnHold | Blending | Ready`
7. **Navigation Elements:**
   - `TopLocationBar` (Active Club + Lactose-Free Lock pill + Role Switcher)
   - `BottomTabBar` (4 Tabs: `Menu`, `Builder`, `Cart (with badge count)`, `Profile` — active/inactive states)
   - `AdminSidebar` (Barista Queue / Inventory Stock)
8. **Icons:**
   - Clean 20px/24px icon library (Lucide or Phosphor Icons plugin in Figma): *Location, Shield/Check, Zap/Caffeine, Plus, Minus, Cart, Bell, User, Sun, Moon, AlertTriangle, Settings*.
9. **Modals & Pop-ups:**
   - `Modal / CaffeineWarning` (*"⚠️ 200mg Caffeine after 18:00 — may affect sleep. Swap to +5g Creatine?"*)
   - `Modal / GuestAuthGate` (*"Sign in to complete your order — your custom shake is saved!"*)
   - `Toast / OrderNotification` (*"Shake #B-24 is ready at Express Shelf!"*)

---

## 3. STAGE 5 Checklist — All High-Fidelity Screens (15 pts)

Design these **11 clean High-Fi screens** on Page `04 • High-Fi UI Screens` using ONLY components from your UI Kit (covering all 3 roles from Stage 3):

### Role 1: Guest User
1. **`01_Landing_Guest`** (`393×852`) — Hero value prop (*"Zero Queue. Exact Macros."*), KPI highlights (`<90s pickup`), CTA *"Explore Bar Menu"* & *"Sign In"*.
2. **`02_Auth_Login_SignUp`** (`393×852`) — Phone/Email + OTP inputs + Role selector (`Club Member` / `Barista Admin`) + **Visible Error State variant** (`Invalid OTP`).

### Role 2: Registered Club Member (Main Flow)
3. **`03_Home_BarMenu`** (`393×852`) — Active Club dropdown, `Lactose-Free Lock` toggle, Goal filter chips (`Muscle Gain`, `Cut <210 kcal`, `Pre-Workout`), Featured Saved Stack card, Ready-made shakes list, Bottom Nav.
4. **`04_Product_Detail`** (`393×852`) — Large shake card, exact P/C/F macro breakdown bar, Protein Brand dropdown (`Dymatize ISO100`), *"Customize Recipe"* & *"Add to Cart"* CTAs.
5. **`05_Custom_Shake_Builder`** (`393×852`) — **HERO SCREEN!**
   - Step 1: Liquid Base (`Almond Milk +250₸`, `Filtered Water +0₸`, `Whole Milk` — disabled if Lactose-Free ON)
   - Step 2: Protein Scoops (`1 Scoop / 25g P`, `1.5 Scoops / 38g P`)
   - Step 3: Boosters (`+5g Creatine +300₸`, `+Half Banana +250₸`, `Pre-Workout 200mg Caffeine` — triggers safety modal!)
   - **Sticky Live Macro Dock** at bottom displaying live variables: `kcal | P | C | F | Price ₸` + *"Add to Cart"* button.
6. **`06_Safety_Warning_Modal`** (Overlay Frame) — High-Caffeine Warning (`>150mg after 18:00`) with *"Swap to Creatine"* & *"Keep Anyway"* buttons.
7. **`07_Cart_Smart_Timing`** (`393×852`) — Itemized cart with `- / +` quantity stepper, Radio Buttons for timing (*Blend Now / Hold Until I Tap / Schedule 20:15*), Payment selector (*Kaspi QR / Apple Pay / Club Deposit*) + *Payment Failed* error state.
8. **`08_Live_Pickup_Pass`** (`393×852`) — Big Express Shelf Code **`#B-24`**, `0g Lactose Verified` badge, dynamic `order_status` pill, and giant Volt button **`▶ Tap to Start Blending Now`**.
9. **`09_Profile_Settings`** (`393×852`) — Saved Custom Stacks list, Weekly Protein Bar Chart, **Theme Toggle (`Dark Mode` ↔ `Light Mode`)**, Default Lactose-Free Checkbox, Role Switcher.
10. **`10_Notifications`** (`393×852`) — Feed showing: *"Shake #B-24 Ready"*, *"Almond Milk Low — 1-Tap Oat Milk Substitute"*, and *"+120 Club Bonus Points"*.

### Role 3: Barista / Gym Bar Admin
11. **`11_Barista_Admin_Panel`** (`1280×800` Desktop/Tablet POS) — 3 Queue Columns (*On Hold* | *Blending Now* | *Ready on Shelf*) with highlighted `✓ 0g Lactose` tickets, 1-click *"Move to Ready"* button, and right-side **Live Inventory Stock Toggles** (Almond Milk, ISO100 Choc, Creatine, Banana).

---

## 4. STAGE 6 Checklist — Interactive Prototype Using Figma Variables (15 pts)

Create a 3rd Variable Collection called **`AppState`** in Figma Local Variables:

| Variable Name | Type | Default Value | Used For |
| :--- | :--- | :--- | :--- |
| `total_kcal` | **Number** | `210` | Live Kcal display in Sticky Macro Dock |
| `total_protein` | **Number** | `39` | Live Protein (g) display |
| `total_carbs` | **Number** | `5` | Live Carbs (g) display |
| `total_fat` | **Number** | `4` | Live Fat (g) display |
| `total_price` | **Number** | `2700` | Live Price (`₸`) on CTA & Cart |
| `cart_qty` | **Number** | `0` | Badge count on Bottom Nav Cart icon |
| `is_logged_in` | **Boolean** | `false` | Controls Guest Auth Gate (`If/Else`) |
| `lactose_free_only` | **Boolean** | `true` | Toggles Lactose-Free badge & disables dairy |
| `creatine_added` | **Boolean** | `true` | Tracks toggle state of `+5g Creatine` card |
| `banana_added` | **Boolean** | `false` | Tracks toggle state of `+Half Banana` card |
| `show_caffeine_modal` | **Boolean** | `false` | Controls visibility of Caffeine Warning Modal |
| `order_status` | **String** | `"On Hold"` | Updates live text on Pickup Pass (`#B-24`) |
| `selected_role` | **String** | `"Guest"` | Displays active role (`Guest / Member / Barista`) |

### Bind & Wire These 6 Required Interactive Flows (for Live Defense Demo!):
1. **Live Macro Math (`05_Custom_Shake_Builder`):**
   - Bind the text layers in Sticky Live Macro Dock to `total_kcal`, `total_protein`, `total_carbs`, `total_fat`, `total_price`.
   - On `+Half Banana` card click → Add **Conditional**:
     - `If banana_added == false`: Set `banana_added = true`, `total_kcal = total_kcal + 55`, `total_carbs = total_carbs + 13`, `total_price = total_price + 250`.
     - `Else`: Set `banana_added = false`, `total_kcal = total_kcal - 55`, `total_carbs = total_carbs - 13`, `total_price = total_price - 250`.
   - Do the same toggle math for `+5g Creatine` (`total_price ± 300`).
2. **Safety Modal Trigger:**
   - On `Pre-Workout 200mg Caffeine` click → Open Overlay `06_Safety_Warning_Modal` (or Set `show_caffeine_modal = true`). Clicking *"Swap to Creatine"* closes modal and turns on `creatine_added = true`.
3. **Guest Checkout Conditional Gate (`If/Else`):**
   - On *"Add to Cart / Checkout"* button click → Add **Conditional**:
     - `If is_logged_in == false` → Navigate to `02_Auth_Login_SignUp`.
     - `Else` → Set `cart_qty = cart_qty + 1` & Navigate to `07_Cart_Smart_Timing`.
   - On `02_Auth_Login_SignUp` *"Sign In"* button → Set `is_logged_in = true`, `selected_role = "Member"`, `cart_qty = 1`, Navigate to `07_Cart_Smart_Timing`.
4. **Cart Quantity Stepper (`07_Cart_Smart_Timing`):**
   - `+` button: `cart_qty = cart_qty + 1`, `total_price = total_price + 2700`.
   - `-` button: `If cart_qty > 1` → `cart_qty = cart_qty - 1`, `total_price = total_price - 2700`.
5. **Smart Blending Trigger (`08_Live_Pickup_Pass`):**
   - On `▶ Tap to Start Blending Now` click → Set `order_status = "Blending (03:45)"` + Change button variant to `Active (Emerald)`. After delay (`3000ms`), set `order_status = "Ready at Shelf #B-24!"`.
6. **One-Click Dark / Light Theme Switch (`09_Profile_Settings`):**
   - On Theme Switch toggle → **Set Variable Mode** on parent container: `Semantic → Light` / `Semantic → Dark`.

---

## 5. Fast Tip for Yertis's AI Prompting
If you use AI tools (Figma AI, Claude, ChatGPT, or `html.to.design`) to speed up Stage 4–5:
- Always attach our 3 completed files (`01_Stage1_Technical_Specification`, `02_Stage2_JTBD`, `03_Stage3_User_Flows`) + this guide so the AI uses the **exact same brand colors (`#0F1115`, `#CCFF00`, `#10B981`), 3 user roles, and variable names**.
- **Do NOT skip manually wiring the Figma Variables in Stage 6** — instructors click directly on the Local Variables panel and Prototype tab during the defense!
