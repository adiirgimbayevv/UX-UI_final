# MacroBar — UI/UX Design Final Project (Complete 8-Stage Delivery)

**Course:** UI/UX Design — Final Examination  
**Team Members (2 Students):**
- **Irgimbayev Adi** — *UX Research, Information Architecture, User Flows, Frontend Implementation & Deployment*
- **Ydyrys Yertis** — *Design System / UI Kit, 55 Figma Variables, High-Fidelity UI & Interactive Prototype*

**Live Interactive Web App (Stage 7):** [https://adiirgimbayevv.github.io/UX-UI_final/](https://adiirgimbayevv.github.io/UX-UI_final/)  
**Figma Project File (Stages 4–6):** [https://www.figma.com/design/uT8iUYBUE1T6j0Dj098ODR/MacroBar---Final-UI-UX-Project](https://www.figma.com/design/uT8iUYBUE1T6j0Dj098ODR/MacroBar---Final-UI-UX-Project)  
**GitHub Source Repository:** [https://github.com/adiirgimbayevv/UX-UI_final](https://github.com/adiirgimbayevv/UX-UI_final)

---

## All 8 Final Project Deliverables (100 / 100 Points)

| No. | Stage / Deliverable | Points | Format / Link | Status |
| :---: | :--- | :---: | :--- | :---: |
| **1** | **Project Brief / Technical Specification (TS)** | 10 | [`01_Stage1_Technical_Specification_MacroBar.html`](./01_Stage1_Technical_Specification_MacroBar.html) *(4 A4 Pages — Print to PDF)* | ✅ Complete |
| **2** | **Jobs To Be Done (JTBD) Analysis** | 10 | [`02_Stage2_JTBD_Analysis_MacroBar.html`](./02_Stage2_JTBD_Analysis_MacroBar.html) *(6 Job Stories + Traceability)* | ✅ Complete |
| **3** | **User Flow for Each User Role (3 Roles)** | 10 | [`03_Stage3_User_Flows_MacroBar.html`](./03_Stage3_User_Flows_MacroBar.html) *(Guest, Club Member, Barista Admin)* | ✅ Complete |
| **4** | **UI Kit / Design System** | 10 | [Figma File — Page `03 • UI Kit / Design System`](https://www.figma.com/design/uT8iUYBUE1T6j0Dj098ODR/MacroBar---Final-UI-UX-Project) *(9 Component Sets, 5 States, Auto Layout)* | ✅ Complete |
| **5** | **Complete High-Fidelity UI Design (11 Screens)** | 15 | [Figma File — Page `04 • High-Fi UI Screens`](https://www.figma.com/design/uT8iUYBUE1T6j0Dj098ODR/MacroBar---Final-UI-UX-Project) *(10 Mobile + 1280px Barista POS)* | ✅ Complete |
| **6** | **Interactive Prototype Using Figma Variables** | 15 | [Figma File — 55 Variables across 4 Collections](https://www.figma.com/design/uT8iUYBUE1T6j0Dj098ODR/MacroBar---Final-UI-UX-Project) *(`Primitives`, `Semantic Dark/Light`, `AppState`, `Prototype UI`)* | ✅ Complete |
| **7** | **Design-to-Code Implementation** | 15 | [`index.html`](./index.html) + [`styles.css`](./styles.css) + [`app.js`](./app.js) &rarr; [**Live Demo**](https://adiirgimbayevv.github.io/UX-UI_final/) | ✅ Complete |
| **8** | **Final Presentation & Oral Defense Q&A** | 15 | [`08_Stage8_Final_Presentation_MacroBar.html`](./08_Stage8_Final_Presentation_MacroBar.html) *(12 Widescreen Slides + 13 Q&A Answers)* | ✅ Complete |

---

## Key Technical Highlights (Stage 7 Coded Implementation)
- **1:1 Token Parity:** `styles.css` mirrors Figma's `Primitives (18)` and `Semantic (17)` collections with instant **Dark Mode ↔ Light Mode** switching (`[data-theme="light"]`).
- **Live AppState Variables Inspector:** Real-time drawer displays all 14 `AppState` variables updating on every click (`total_kcal`, `total_protein`, `total_price`, `cart_qty`, `is_logged_in`, `lactose_free_only`, `order_status`).
- **Two-Sided Live Sync:** Toggling *Almond Milk OFF* or clicking *Mark Ready on Shelf* in the **1280px Barista Admin POS** immediately updates the **Member's Shake Builder** and **Pickup Pass `#B-24`**.
