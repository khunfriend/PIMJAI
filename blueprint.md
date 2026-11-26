# Blueprint — LUMIÈRE PARFUM

> **ประเภทเอกสาร:** Product Requirements Document (PRD) ที่ได้จากการ reverse engineer โค้ดจริงในโปรเจกต์
> **Repository:** `khunfriend/PIMJAI` · **Branch:** `main`
> **สถานะ:** v1.0 — Frontend-only storefront (ยังไม่มี backend / ไม่มีการชำระเงินจริง)
> **อัปเดตล่าสุด:** 26 พ.ย. 2569

---

## 1. ภาพรวมผลิตภัณฑ์ (Overview)

LUMIÈRE PARFUM คือเว็บไซต์หน้าร้าน (e-commerce storefront) ของแบรนด์น้ำหอมหรู โทนสี ดำ–ทอง–แดงกุหลาบ ให้ผู้ใช้เลือกดูคอลเลกชัน เพิ่มสินค้าลงตะกร้า และผ่านขั้นตอนชำระเงินแบบจำลองจนได้หน้ายืนยันคำสั่งซื้อ

**สโลแกน:** *The Golden Scent of Timeless Elegance* — ประกายความหอมอันเลอค่า ที่สง่างามเหนือกาลเวลา

**แนวคิดแบรนด์:** "กลิ่นหอม คือ แสงสว่างที่มองไม่เห็น" — ขายประสบการณ์ ความทรงจำ และความสง่างาม มากกว่าตัวสินค้า

### 1.1 เป้าหมาย (Goals)
| # | เป้าหมาย | วัดผลจาก |
|---|---|---|
| G1 | สื่อภาพลักษณ์แบรนด์หรูได้ทันทีที่เปิดเว็บ | Hero เต็มจอ ภาพจริง ฟอนต์ serif/display |
| G2 | ผู้ใช้หาและเพิ่มสินค้าลงตะกร้าได้ใน ≤ 2 คลิก | ปุ่ม Add to Cart บนการ์ด + drawer เปิดอัตโนมัติ |
| G3 | ขั้นตอน checkout จบได้ในหน้าเดียว | ฟอร์ม 4 ขั้นตอนในหน้าเดียว + validation ทันที |
| G4 | ใช้งานบนมือถือได้ลื่นเหมือนแอป | Bottom nav, carousel ปัดข้าง, sticky order bar |
| G5 | เจ้าของแก้เนื้อหาได้โดยไม่ต้องแตะ component | ข้อมูลแยกไว้ใน `src/data/*.js` |

### 1.2 สิ่งที่ไม่อยู่ในขอบเขต v1 (Non-goals)
- ไม่มี backend, database หรือ API
- ไม่มีการชำระเงินจริง (ไม่เชื่อม payment gateway)
- ไม่มีระบบสมาชิก / login / ประวัติคำสั่งซื้อ
- ไม่มีหน้า Admin จัดการสินค้า
- ไม่มีหน้ารายละเอียดสินค้า (Product Detail Page)

### 1.3 กลุ่มผู้ใช้ (Personas)
| Persona | ลักษณะ | สิ่งที่ต้องการ |
|---|---|---|
| **ผู้ซื้อของขวัญ** | ซื้อให้คนพิเศษ ใช้มือถือเป็นหลัก | ดูสวย ตัดสินใจเร็ว มีห่อของขวัญฟรี |
| **ผู้ซื้อสายหรู** | ชอบแบรนด์ niche ใส่ใจเรื่องราว | เรื่องราวแบรนด์ กลิ่น (notes) ชัดเจน |
| **เจ้าของร้าน** | ไม่ใช่โปรแกรมเมอร์เต็มตัว | แก้สินค้า/ข้อความในไฟล์เดียว |

---

## 2. โครงสร้างหน้าเว็บ (Sitemap & Routing)

ใช้ **hash routing** (`useHashRoute`) — ไม่ต้องตั้ง rewrite บน Vercel

| Route | หน้า | คอมโพเนนต์ | หมายเหตุ |
|---|---|---|---|
| `/` หรือ `#/` | หน้าแรก (Shop) | `Hero` → `Collection` → `Story` → `Newsletter` | one-page, เมนูเลื่อนไป section |
| `#/checkout` | ชำระเงิน | `pages/Checkout.jsx` | ถ้าตะกร้าว่าง แสดงหน้า empty state |
| `#/success` | ยืนยันคำสั่งซื้อ | `pages/OrderSuccess.jsx` | ข้อมูลคำสั่งซื้ออยู่ใน state — รีเฟรชแล้วหาย |

**Section anchors บนหน้าแรก:** `#home`, `#collection`, `#story`

**Layout ที่ทุกหน้าใช้ร่วมกัน:** `Header` (บน) · `Footer` (ล่าง) · `CartDrawer` (overlay ขวา) · `MobileNav` (เฉพาะหน้า Shop บนมือถือ)

```
┌──────────── Announcement bar ────────────┐
│ Header: nav | LOGO | search ♡ bag         │  sticky
├───────────────────────────────────────────┤
│ #home        Hero slider (3 slides)        │
│ #collection  Product grid (4 cards)        │
│ #story       Brand story slider            │
│              Newsletter                    │
├───────────────────────────────────────────┤
│ Footer: brand text / links / socials       │
└───────────────────────────────────────────┘
  + CartDrawer (slide-in)   + MobileNav (≤760px)
```

---

## 3. ฟีเจอร์และข้อกำหนด (Functional Requirements)

### F1 — Announcement Bar
- ข้อความ: `✦ Complimentary gift wrapping with every order ✦`
- **AC:** แสดงบนสุดทุกหน้า; มือถือย่อฟอนต์เหลือ 9px เพื่อให้อยู่บรรทัดเดียว

### F2 — Header / Navigation (`Header.jsx`)
| ข้อกำหนด | รายละเอียด |
|---|---|
| เมนู | `Home` → `#home`, `Collection` → `#collection`, `The House` → `#story` |
| การทำงาน | กดแล้ว smooth scroll; ถ้าอยู่หน้าอื่น จะกลับ `#/` ก่อนแล้วค่อย scroll (หน่วง 60ms) |
| Active state | ขีดเส้นใต้เมนูที่กดล่าสุด (ตั้งค่าตอนคลิก ไม่ได้ตามตำแหน่ง scroll) |
| Sticky | ติดบนสุด; เลื่อนเกิน 40px → พื้นหลังดำโปร่ง + blur; หน้า checkout/success เป็นแบบทึบตลอด |
| ไอคอนขวา | Search (ยังไม่ทำงาน), Wishlist (badge จำนวน), Bag (จำนวนชิ้น → เปิด drawer) |
| มือถือ ≤760px | เมนูยุบเป็น hamburger แบบ dropdown; ซ่อน Search/Wishlist (ย้ายไป bottom nav) |

### F3 — Hero Slider (`Hero.jsx`)
- ข้อมูลจาก `heroSlides` ใน `products.js` — ปัจจุบัน 3 สไลด์
- เปลี่ยนสไลด์อัตโนมัติทุก **6 วินาที**; กดตัวเลข `01 02 03` เพื่อเลือกเอง; มี progress bar วิ่งตามเวลา
- ทุกสไลด์ใช้ภาพพื้นหลังเดียวกัน `hero.jpg` (เปลี่ยนเฉพาะข้อความ) + gradient มืดด้านซ้ายให้อ่านข้อความออก + zoom-out 14s ตอนโหลด
- ปุ่ม `Explore Collection` → scroll ไป `#collection`

| ฟิลด์ของสไลด์ | ใช้แสดง |
|---|---|
| `eyebrow` | ข้อความเล็ก letter-spacing กว้าง ด้านบน |
| `title` | หัวข้อใหญ่ (Cinzel) |
| `subtitle` | บรรทัดรอง เว้นตัวอักษรกว้าง |
| `tagline` | ประโยคตัวเอียง |
| `label`, `liquid` | **ไม่ได้ใช้แล้ว** (เหลือจากเวอร์ชันขวด SVG) |

- **มือถือ:** ภาพอยู่บน (สูง 300px) ข้อความอยู่ล่าง จัดกึ่งกลาง

### F4 — Product Collection (`Collection.jsx`, `ProductCard.jsx`)
- หัวข้อ `THE LUMIÈRE COLLECTION` · *Timeless scents, forever elegance.*
- การ์ดแต่ละใบ: รูป (สัดส่วน 5:3) · ชื่อ · notes คั่นด้วย `·` · ราคา · ปุ่ม `Add to Cart` · ปุ่มหัวใจ
- **Add to Cart:** เพิ่มลงตะกร้า (ถ้ามีแล้ว qty+1) → ปุ่มเปลี่ยนเป็น `Added ✓` 1.4 วินาที → เปิด CartDrawer อัตโนมัติ
- **Wishlist (หัวใจ):** toggle; แสดงเมื่อ hover (desktop) / แสดงตลอด (มือถือ); เก็บใน memory เท่านั้น
- **Fallback:** ถ้า `image: null` จะแสดงขวด SVG (`Bottle.jsx`) สีตาม `liquid` + พื้นหลังตาม `theme` (`ivory | noir | blush | amber`)

| Breakpoint | Layout |
|---|---|
| >1100px | grid 4 คอลัมน์ (กว้างสุด 330px/ใบ) |
| 761–1100px | grid 2 คอลัมน์ |
| ≤760px | แถวเดียว **ปัดซ้าย–ขวา** (scroll-snap) การ์ดกว้าง 78% เห็นใบถัดไปโผล่ |

### F5 — Brand Story (`Story.jsx`)
- พื้นหลัง `story.jpg` + gradient มืดด้านซ้าย
- แสดง: `OUR STORY` · `LUMIÈRE PARFUM` · สโลแกน EN (ตัวเอียงสีทอง) · สโลแกน TH
- **Story slider:** ย่อหน้าเรื่องราวเลื่อนซ้าย–ขวาทีละย่อหน้า
  - ปุ่ม ← → (disable ที่หัว/ท้าย), เส้นบอกตำแหน่ง (กดได้), ตัวนับ `01 / 02`
  - ปัดนิ้ว ≥ 40px บนมือถือ
  - ความสูงกล่องปรับตามย่อหน้าที่แสดง (animate)
- จำนวนสไลด์ = จำนวนย่อหน้าใน `story` ของ `brand.js`

### F6 — Newsletter (`Newsletter.jsx`)
- ช่องอีเมล (HTML5 `type=email`, required) + ปุ่ม Subscribe
- **AC:** กดแล้วแสดง `Merci ✦ You're on the list.` — **ไม่ได้บันทึกอีเมลไว้ที่ใด**

### F7 — Footer (`Footer.jsx`)
- ข้อความแบรนด์สั้น (`shortAbout`) ด้านบน
- โลโก้ · ลิงก์ Shop / About Us / FAQ / Contact (ยังเป็น `#`) · โซเชียล Instagram / Facebook / TikTok / YouTube (ยังเป็น `#`) · copyright ปีปัจจุบันอัตโนมัติ
- ปุ่มกลับขึ้นบน (ซ่อนบนมือถือเพราะมี bottom nav)

### F8 — Cart (`useCart.js`, `CartDrawer.jsx`)
| ข้อกำหนด | รายละเอียด |
|---|---|
| การเก็บข้อมูล | `localStorage` key `lumiere-cart` — รีเฟรชแล้วไม่หาย |
| รายการ | `{ id, name, price, image, notes, qty }` — รวมรายการตาม `id` |
| Actions | `add`, `setQty` (qty ≤ 0 = ลบ), `remove`, `clear` |
| Derived | `count` = ผลรวม qty, `subtotal` = Σ price × qty |
| Drawer | slide จากขวา กว้างสุด 420px; ปิดด้วย ×, คลิก backdrop, หรือ `Esc`; ล็อก scroll ของ body ขณะเปิด |
| ในรายการ | รูป · ชื่อ · notes · ปุ่ม − / + · ราคารวมบรรทัด · Remove |
| Footer drawer | Subtotal + ปุ่ม `Checkout` → `#/checkout` |
| Empty state | *Your bag is empty.* + ปุ่ม Continue Shopping |

### F9 — Checkout (`pages/Checkout.jsx`)
ฟอร์มหน้าเดียว 4 ขั้นตอน + Order Summary

**ขั้นตอน 1 — Contact:** Email, Phone
**ขั้นตอน 2 — Shipping Address:** First name, Last name, Address, District/Sub-district, Province, Postal code
**ขั้นตอน 3 — Delivery:**

| ตัวเลือก | ระยะเวลา | ค่าส่ง |
|---|---|---|
| Standard Delivery (default) | 3–5 วันทำการ | ฟรี |
| Express Delivery | 1–2 วันทำการ | ฿150 |

+ checkbox ห่อของขวัญฟรี (ติ๊กไว้เป็นค่าเริ่มต้น)

**ขั้นตอน 4 — Payment:**

| วิธี | รายละเอียด |
|---|---|
| Credit / Debit Card (default) | Name on card, Card number, Expiry, CVC |
| PromptPay QR | แสดง QR **ตัวอย่าง** (ลายสุ่ม ไม่ใช่ QR จริง) + ยอดเงิน |
| Cash on Delivery | ค่าธรรมเนียม ฿50 |

**Validation rules (ตรวจตอนกด Place Order):**

| ฟิลด์ | กฎ | ข้อความ |
|---|---|---|
| ฟิลด์ที่อยู่/ติดต่อทั้งหมด | ห้ามว่าง | `Required` |
| Email | รูปแบบ `x@y.z` | `Invalid email` |
| Phone | ตัวเลข ≥ 9 หลัก (กรองให้เหลือแต่ตัวเลข สูงสุด 10) | `Invalid phone number` |
| Postal code | ตัวเลข 5 หลัก | `5 digits` |
| Card number* | ≥ 15 หลัก (จัดรูปแบบ `1234 5678 …` ระหว่างพิมพ์) | `Invalid card number` |
| Expiry* | `MM/YY` เดือน 01–12 (ใส่ `/` ให้อัตโนมัติ) | `MM/YY` |
| CVC* | 3–4 หลัก | `Invalid` |

\* ตรวจเฉพาะเมื่อเลือกจ่ายด้วยบัตร · ถ้าผิด → ขอบแดง + ข้อความใต้ช่อง + focus ไปช่องแรกที่ผิด

**Promo code:** `LUMIERE10` = ลด 10% ของ subtotal (ไม่สนตัวพิมพ์เล็ก/ใหญ่) · โค้ดผิด → `Invalid code`

**สูตรยอดรวม:**
```
discount = round(subtotal × promoRate)
total    = subtotal − discount + shippingFee + codFee
```

**Place Order:** ปุ่มแสดง `Processing…` 1.2 วินาที (จำลอง) → สร้าง order → ล้างตะกร้า → ไป `#/success`
- Order ID: `LM` + เลข 8 หลักท้ายของ `Date.now()`

**Order Summary:**
- Desktop: กล่องด้านขวา sticky (top 100px)
- ≤900px: ย้ายขึ้นไปบนสุดของฟอร์ม
- ≤760px: **พับได้** (`Show order summary (n) ▾ ฿ยอดรวม`) + **แถบล่างติดจอ** แสดง Total + ปุ่ม Place Order

**ข้อความแจ้งเตือน:** `🔒 Demo checkout — ข้อมูลไม่ถูกส่งไปที่ใด และไม่มีการตัดเงินจริง`

### F10 — Order Confirmation (`pages/OrderSuccess.jsx`)
- แสดง: `Merci, {ชื่อ}` · *Your order is confirmed* · อีเมล · Order number · Delivery · Payment · รายการสินค้า × qty · Total
- ปุ่ม Continue Shopping → `#/`
- **ข้อจำกัด:** ถ้ารีเฟรชหน้า จะแสดง `No recent order` (order ไม่ได้ถูกบันทึก)

### F11 — Mobile Bottom Navigation (`MobileNav.jsx`)
- แสดงเฉพาะ ≤760px และเฉพาะหน้า Shop (ซ่อนในหน้า checkout/success)
- 5 ปุ่ม: **Home · Shop · Story · Saved · Bag**
- ไฮไลต์สีทองตาม section ที่อยู่กลางจอ (คำนวณจาก scroll)
- Saved → scroll ไป Collection (ยังไม่มีหน้า wishlist) · Bag → เปิด drawer
- badge แดงแสดงจำนวน wishlist / ตะกร้า · รองรับ safe-area (iPhone notch)

---

## 4. Data Model

### 4.1 Product — `src/data/products.js → products[]`
```js
{
  id: 1,                          // number, ต้องไม่ซ้ำ (ใช้เป็น key ของตะกร้า)
  name: 'Blanche Éclat',          // string
  notes: ['Floral','Musk','Amber'],// string[] — แสดงคั่นด้วย ·
  price: 8990,                    // number (บาท) — แสดงผ่าน formatPrice → "฿ 8,990"
  liquid: '#e8b65a',              // string hex — ใช้เมื่อไม่มีรูป
  theme: 'ivory',                 // 'ivory' | 'noir' | 'blush' | 'amber' — ใช้เมื่อไม่มีรูป
  image: '/images/blanche-eclat.jpg' // string | null — path ใน public/
}
```

**สินค้าปัจจุบัน**

| id | ชื่อ | Notes | ราคา |
|---|---|---|---|
| 1 | Blanche Éclat | Floral · Musk · Amber | ฿8,990 |
| 2 | Noir Absolu | Amber · Leather · Vanilla | ฿8,990 |
| 3 | Rose Éternelle | Rose · Peony · Musk | ฿8,990 |
| 4 | Ambre Divin | Amber · Spices · Wood | ฿8,990 |

### 4.2 Hero Slide — `products.js → heroSlides[]`
`{ eyebrow, title, subtitle, tagline, label*, liquid* }` (*ไม่ได้ใช้)

### 4.3 Brand Copy — `src/data/brand.js`
| export | ชนิด | ใช้ที่ |
|---|---|---|
| `slogan` | `{ en, th }` | Story |
| `story` | `string[]` (1 ย่อหน้า = 1 สไลด์) | Story slider |
| `shortAbout` | `string` | Footer |

### 4.4 Cart Item (localStorage `lumiere-cart`)
`{ id, name, price, image, notes, qty }`

### 4.5 Order (React state เท่านั้น)
```js
{ id: 'LM12345678', items: CartItem[], total, email, name, payment, shipping }
```

---

## 5. Design System

### 5.1 สี (CSS variables ใน `:root`)
| Token | ค่า | ใช้กับ |
|---|---|---|
| `--ink` | `#120b08` | พื้นหลังหลัก, ปุ่มทึบ |
| `--ink-2` | `#1f1410` | พื้นเข้มรอง |
| `--cream` | `#f3e9db` | ข้อความบนพื้นเข้ม, พื้น drawer/checkout |
| `--cream-2` | `#e8dac6` | เส้นคั่น, ข้อความรอง |
| `--gold` | `#c9a56a` | focus ring, ribbon |
| `--gold-light` | `#ecd4a2` | hover, active, tagline |
| `--rose` | `#9c0f1a` | badge, wishlist ที่เลือก |
| `--rose-deep` | `#5e0710` | hover ปุ่มทึบ |
| `--text-dark` | `#2a1d14` | ข้อความบนพื้นครีม |
| `--text-muted` | `#6d5a48` | ข้อความรอง |

### 5.2 Typography
| Token | ฟอนต์ | ใช้กับ |
|---|---|---|
| `--display` | Cinzel | โลโก้, หัวข้อ, ปุ่ม, ราคา (ตัวพิมพ์ใหญ่) |
| `--serif` | Cormorant Garamond → Noto Serif Thai | เนื้อหาทั่วไป, ตัวเอียง |
| `--thai` | Noto Serif Thai | ข้อความภาษาไทย (สโลแกน, story, footer) |
| `--sans` | Montserrat | eyebrow, label ฟอร์ม, ตัวนับ |

โหลดจาก Google Fonts ใน `index.html`

### 5.3 Components พื้นฐาน
- `.btn-outline` (ขอบครีมบนพื้นเข้ม) · `.btn-dark` (ทึบดำ) · `.btn-outline-dark` (ขอบดำบนพื้นครีม) · `.btn-block`
- `.eyebrow` (ตัวเล็ก uppercase spacing .38em) · `.eyebrow.line` (มีเส้นสองข้าง)
- Silk background (`.silk-dark`, `.silk-light`) ทำจาก gradient ซ้อนกัน

### 5.4 Motion
| ชื่อ | ใช้ที่ |
|---|---|
| `fadeUp` | ข้อความ hero, panel ชำระเงิน, summary |
| `heroZoom` | ภาพ hero 14s |
| `progress` | แถบเวลา hero 6s |
| slide `.6s cubic-bezier(.65,0,.35,1)` | story slider |
| drawer `.4s cubic-bezier(.2,.8,.2,1)` | cart drawer |

### 5.5 Responsive Breakpoints
| ช่วง | ชื่อ | การเปลี่ยนแปลงหลัก |
|---|---|---|
| > 1100px | Desktop | layout เต็ม, grid 4 คอลัมน์ |
| ≤ 1100px | Tablet | grid 2 คอลัมน์, footer เรียงแนวตั้ง, ลด gap เมนู |
| ≤ 900px | — | checkout 1 คอลัมน์, summary ขึ้นบน |
| ≤ 760px | Mobile | hamburger, bottom nav, carousel ปัดข้าง, hero/story ภาพบน–ข้อความล่าง, summary พับได้, sticky order bar |
| ≤ 560px | Small mobile | ฟอร์ม 1 คอลัมน์, ปุ่มเลือกวิธีชำระเรียงแนวตั้ง |

---

## 6. สถาปัตยกรรมทางเทคนิค (Technical Architecture)

| ด้าน | เลือกใช้ |
|---|---|
| Framework | React 18.3 (function components + hooks) |
| Build tool | Vite 5.4 + `@vitejs/plugin-react` |
| Styling | CSS ไฟล์เดียว (`src/index.css`) + CSS variables, ไม่มี CSS framework |
| Routing | Hash router เขียนเอง (`useHashRoute`) — ไม่มี dependency |
| State | `useState` / `useReducer` ใน `App.jsx`, ส่งลงไปทาง props |
| Persistence | `localStorage` (ตะกร้าเท่านั้น) |
| Dependencies runtime | `react`, `react-dom` เท่านั้น |
| Bundle (prod) | JS ~173 KB (gzip ~56 KB) · CSS ~25 KB (gzip ~6 KB) |

### 6.1 โครงสร้างไฟล์
```
PIMJAI/
├── index.html              # โหลดฟอนต์, mount #root
├── vite.config.js
├── blueprint.md            # เอกสารนี้
├── public/images/          # hero.jpg, story.jpg, รูปสินค้า 4 รูป (ตัดจาก collage)
└── src/
    ├── main.jsx            # entry
    ├── App.jsx             # state กลาง (cart, wishlist, drawer, lastOrder) + เลือกหน้า
    ├── index.css           # design system + ทุก component + responsive
    ├── data/
    │   ├── products.js     # products, heroSlides, formatPrice
    │   └── brand.js        # slogan, story, shortAbout
    ├── hooks/
    │   ├── useCart.js      # reducer ตะกร้า + localStorage
    │   └── useHashRoute.js # route จาก location.hash + navigate()
    ├── components/
    │   ├── Header.jsx  Hero.jsx  Collection.jsx  ProductCard.jsx
    │   ├── Story.jsx   Newsletter.jsx  Footer.jsx
    │   ├── CartDrawer.jsx  MobileNav.jsx
    │   ├── Bottle.jsx      # ขวด SVG fallback
    │   └── Icons.jsx       # ไอคอน SVG ทั้งหมด
    └── pages/
        ├── Checkout.jsx
        └── OrderSuccess.jsx
```

### 6.2 Data flow
```
products.js ─► Collection ─► ProductCard ──onAdd──► App.cart.add() ─► localStorage
                                                       │
Header / MobileNav ◄── cart.count ────────────────────┤
CartDrawer ◄── cart (items, subtotal, setQty, remove) ┤
Checkout ◄── cart ──onPlaced(order)──► App: setLastOrder, cart.clear(), navigate('/success')
OrderSuccess ◄── lastOrder
```

---

## 7. Non-functional Requirements

| ด้าน | ข้อกำหนด / สถานะปัจจุบัน |
|---|---|
| **Performance** | dependency น้อย, รูป JPG q90 (hero ~130 KB); ไม่มี lazy-load รูป |
| **Responsive** | รองรับ 375px ขึ้นไป ไม่มี horizontal scroll (ทดสอบ 375 / 768 / 1280 / 1440) |
| **Accessibility** | `aria-label` บนปุ่มไอคอน, `aria-expanded` บน summary, `aria-hidden` บน drawer/สไลด์ที่ซ่อน, `role="img"` บนภาพพื้นหลัง, ปิด drawer ด้วย Esc, `autoComplete` ครบในฟอร์ม; **ยังไม่มี** focus trap ใน drawer และ skip link |
| **Browser** | ใช้ `:has()`, `scroll-snap`, `env(safe-area-inset-*)`, `backdrop-filter` — รองรับ browser รุ่นใหม่ |
| **Privacy** | ข้อมูลฟอร์มอยู่ใน React state เท่านั้น ไม่ถูกส่งออก; ตะกร้าเก็บในเครื่องผู้ใช้ |
| **SEO** | มีแค่ `<title>`; ยังไม่มี meta description / Open Graph / favicon |

---

## 8. Deployment

| รายการ | ค่า |
|---|---|
| Source | GitHub `khunfriend/PIMJAI` (`main`) |
| Hosting | Vercel — auto deploy ทุกครั้งที่ push `main` |
| Build | `npm run build` → `dist/` (Vercel ตรวจจับ Vite อัตโนมัติ) |
| Preview URL | `pimjai.vercel.app` |
| Custom domain | `khunfriend.online` → redirect 308 → `www.khunfriend.online` |
| DNS | Cloudflare — A `@` + CNAME `www` ตามค่าที่ Vercel ให้, Proxy = **DNS only** (เมฆเทา) |
| Dev | `npm install` → `npm run dev` (port 5173, หรือ 5182 ผ่าน launch config) |

---

## 9. ข้อจำกัดที่ทราบ & ช่องว่าง (Known Gaps)

| # | ประเด็น | ผลกระทบ |
|---|---|---|
| K1 | ปุ่ม Search ไม่ทำงาน | ผู้ใช้กดแล้วไม่มีอะไรเกิดขึ้น |
| K2 | Wishlist ไม่ถูกบันทึก + ไม่มีหน้า wishlist | รีเฟรชแล้วหาย; ปุ่ม Saved แค่เลื่อนไปที่สินค้า |
| K3 | Newsletter ไม่บันทึกอีเมล | เก็บ lead ไม่ได้ |
| K4 | หน้า success หายเมื่อรีเฟรช | ผู้ใช้อาจสับสน |
| K5 | ลิงก์ footer / โซเชียล เป็น `#` | — |
| K6 | ทุกสไลด์ hero ใช้ภาพเดียวกัน; ฟิลด์ `label`/`liquid` ไม่ได้ใช้ | ความหลากหลายของสไลด์ต่ำ |
| K7 | รูปตัดจาก collage ความละเอียดต่ำ (hero 1657×354) | ภาพอาจแตกบนจอใหญ่/retina |
| K8 | ไม่มีหน้ารายละเอียดสินค้า, ไม่มีคำบรรยายกลิ่น | ข้อมูลประกอบการตัดสินใจน้อย |
| K9 | Active state เมนู desktop ไม่ตาม scroll | ไม่ตรงกับตำแหน่งจริง |
| K10 | ไม่มี focus trap ใน drawer, ไม่มี meta SEO/OG | a11y / การแชร์ลิงก์ |

---

## 10. Roadmap (ข้อเสนอ)

| Phase | งาน | แนวทาง |
|---|---|---|
| **v1.1** — Content & polish | หน้ารายละเอียดสินค้า + คำบรรยายกลิ่น (top/heart/base notes) | เพิ่มฟิลด์ใน `products.js`, route `#/product/:id` |
| | ภาพ hero แยกต่อสไลด์ + ภาพความละเอียดสูง | ฟิลด์ `image` ใน `heroSlides` |
| | Wishlist เก็บ localStorage + หน้า Saved | ใช้ pattern เดียวกับ `useCart` |
| | Meta SEO / OG image / favicon | แก้ `index.html` |
| **v2** — Dynamic (Supabase) | สินค้าดึงจาก database | ตาราง `products`, อ่านด้วย supabase-js |
| | บันทึกคำสั่งซื้อ + newsletter | ตาราง `orders`, `order_items`, `subscribers` + RLS |
| | หน้า Admin (login) จัดการสินค้า/คำสั่งซื้อ/อัปโหลดรูป | Supabase Auth + Storage |
| **v3** — Payment จริง | บัตร / PromptPay จริง | Omise หรือ Stripe ผ่าน serverless function (ห้ามรับเลขบัตรตรงในเว็บ — ใช้ hosted fields/token) |
| | อีเมลยืนยันคำสั่งซื้อ | Resend / Supabase Edge Function |

---

## 11. Open Questions
1. ราคาทุกรุ่นเท่ากัน (฿8,990) จริงหรือจะแยกตามขนาดขวด (50ml / 100ml)?
2. ต้องการรองรับหลายภาษา (TH/EN toggle) หรือคงแบบผสมเหมือนตอนนี้?
3. เงื่อนไขส่งฟรี / ค่าส่งต่างจังหวัด / ส่งต่างประเทศ?
4. "The House" ควรเป็นหน้าแยก (About) หรือคงเป็น section Story?
5. เมื่อทำ v2 ใครเป็นผู้ดูแลหน้า Admin และต้องการ role กี่ระดับ?
