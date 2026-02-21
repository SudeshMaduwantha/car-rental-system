# CarRent SL — Complete System Documentation

> **Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Prisma · MongoDB Atlas · Clerk · Stripe · Resend · Twilio

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Database Schema](#3-database-schema)
4. [Directory Structure](#4-directory-structure)
5. [Public Features](#5-public-features)
   - 5.1 [Home Page — Car Listing](#51-home-page--car-listing)
   - 5.2 [Search & Filter](#52-search--filter)
   - 5.3 [Car Detail Page](#53-car-detail-page)
   - 5.4 [Car Gallery (Multi-Image)](#54-car-gallery-multi-image)
   - 5.5 [Booking Form](#55-booking-form)
   - 5.6 [Availability Calendar](#56-availability-calendar)
   - 5.7 [Coupon / Discount System](#57-coupon--discount-system)
   - 5.8 [Deposit Payment (Stripe)](#58-deposit-payment-stripe)
   - 5.9 [Booking Success Page](#59-booking-success-page)
   - 5.10 [Invoice PDF Download](#510-invoice-pdf-download)
   - 5.11 [My Bookings Page](#511-my-bookings-page)
   - 5.12 [Self-Cancel Booking](#512-self-cancel-booking)
   - 5.13 [Car Reviews & Ratings](#513-car-reviews--ratings)
   - 5.14 [About Page](#514-about-page)
   - 5.15 [Contact Page](#515-contact-page)
6. [Notifications](#6-notifications)
   - 6.1 [Email (Resend)](#61-email-resend)
   - 6.2 [SMS / WhatsApp (Twilio)](#62-sms--whatsapp-twilio)
7. [Admin Panel](#7-admin-panel)
   - 7.1 [Authentication (Clerk)](#71-authentication-clerk)
   - 7.2 [Admin Dashboard](#72-admin-dashboard)
   - 7.3 [Car Management](#73-car-management)
   - 7.4 [Booking Management](#74-booking-management)
   - 7.5 [Booking Calendar](#75-booking-calendar)
   - 7.6 [Coupon Management](#76-coupon-management)
   - 7.7 [Customer Directory](#77-customer-directory)
   - 7.8 [CSV Export](#78-csv-export)
8. [API Routes](#8-api-routes)
9. [UI / UX Features](#9-ui--ux-features)
   - 9.1 [Dark Mode](#91-dark-mode)
   - 9.2 [Bilingual (Sinhala / English)](#92-bilingual-sinhala--english)
   - 9.3 [Fully Responsive (Mobile-First)](#93-fully-responsive-mobile-first)
   - 9.4 [SEO Metadata](#94-seo-metadata)
10. [Image Handling](#10-image-handling)
11. [Environment Variables](#11-environment-variables)
12. [Running the Project](#12-running-the-project)

---

## 1. Project Overview

**CarRent SL** is a full-stack car rental management system built for Sri Lanka. It allows customers to browse cars, check availability, make bookings, pay an advance online, and receive confirmation via email & SMS — all without creating an account. The admin panel (protected by Clerk authentication) provides full control over the fleet, bookings, coupons, and customers.

---

## 2. Technology Stack

| Category | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.1.6 |
| Language | TypeScript | ^5 |
| Styling | Tailwind CSS | v4 |
| Database ORM | Prisma | ^6.19.0 |
| Database | MongoDB Atlas | — |
| Authentication | Clerk | ^6.38.1 |
| Payments | Stripe | ^20.3.1 |
| Email | Resend | ^6.9.2 |
| SMS / WhatsApp | Twilio | ^5.12.2 |
| Charts | Recharts | ^3.7.0 |
| PDF Generation | jsPDF + jspdf-autotable | ^4.2.0 |
| Image Upload | Local (`/public/car-images/`) + Cloudinary | — |
| Theme | next-themes | ^0.4.6 |
| React | React 19 | 19.2.3 |

---

## 3. Database Schema

The database is MongoDB (via Prisma). There are 4 models:

### 3.1 `Car`
| Field | Type | Description |
|---|---|---|
| `id` | ObjectId | Auto-generated primary key |
| `name` | String | Full car name (includes brand, e.g. "Nissan Leaf") |
| `brand` | String | Car brand (e.g. "Nissan") |
| `pricePerDay` | Int | Daily rental rate in LKR |
| `type` | String | Hybrid / Electric / Petrol / Diesel |
| `transmission` | String | Automatic / Manual |
| `seats` | Int | Number of seats |
| `image` | String? | Primary image URL |
| `images` | String[] | Gallery image array |
| `category` | String? | Budget / Standard / Premium / SUV / Van |
| `mileageLimitPerDay` | Int? | Daily km limit |
| `extraChargePerKm` | Int? | Extra charge per km over limit (LKR) |
| `features` | String[] | Feature tags (e.g. "A/C", "GPS") |
| `weekendSurchargePercent` | Int | Weekend price surcharge % (default 0) |
| `isAvailable` | Boolean | Whether car is listed as available |
| `createdAt` | DateTime | Record creation time |

### 3.2 `Booking`
| Field | Type | Description |
|---|---|---|
| `id` | ObjectId | Booking ID |
| `carId` | ObjectId | Reference to Car |
| `customerName` | String | Customer full name |
| `customerPhone` | String | Phone number (used as customer identifier) |
| `customerEmail` | String? | Optional email for notifications |
| `startDate` | DateTime | Pick-up date |
| `endDate` | DateTime | Return date |
| `totalPrice` | Int | Final price after discounts (LKR) |
| `depositAmount` | Int | 30% advance amount (LKR) |
| `depositPaid` | Boolean | Whether advance has been paid |
| `licenseImageUrl` | String? | Driving license image URL |
| `couponCode` | String? | Applied coupon code |
| `discountAmount` | Int | Discount applied (LKR) |
| `paymentStatus` | String | `unpaid` / `paid` / `refunded` |
| `stripeSessionId` | String? | Stripe checkout session ID |
| `status` | String | `pending` / `confirmed` / `active` / `completed` / `cancelled` |
| `createdAt` | DateTime | Booking creation time |

### 3.3 `Coupon`
| Field | Type | Description |
|---|---|---|
| `id` | ObjectId | Coupon ID |
| `code` | String (unique) | Coupon code (uppercase) |
| `discountPercent` | Int | Discount percentage (1–100) |
| `maxUses` | Int | Maximum number of uses |
| `usedCount` | Int | Current use count |
| `expiresAt` | DateTime? | Optional expiry date |
| `isActive` | Boolean | Whether coupon is enabled |
| `createdAt` | DateTime | Creation time |

### 3.4 `Review`
| Field | Type | Description |
|---|---|---|
| `id` | ObjectId | Review ID |
| `carId` | ObjectId | Reference to Car |
| `authorName` | String | Reviewer name |
| `authorPhone` | String | Reviewer phone |
| `rating` | Int | Rating 1–5 |
| `comment` | String | Review text |
| `createdAt` | DateTime | Submission time |

---

## 4. Directory Structure

```
car-rental-system/
├── prisma/
│   └── schema.prisma              # DB schema (Car, Booking, Coupon, Review)
├── public/
│   └── car-images/                # Local car image storage
├── src/
│   ├── middleware.ts               # Clerk route protection for /admin
│   ├── lib/
│   │   ├── prisma.ts              # Prisma client singleton
│   │   ├── email.ts               # Resend email utilities
│   │   ├── sms.ts                 # Twilio SMS/WhatsApp utilities
│   │   └── translations.ts        # Sinhala + English UI strings
│   ├── app/
│   │   ├── layout.tsx             # Root layout (ClerkProvider, SiteLayout)
│   │   ├── page.tsx               # Home page (car listing + hero)
│   │   ├── globals.css            # Tailwind v4 CSS + dark mode tokens
│   │   ├── about/                 # About page
│   │   ├── contact/               # Contact page
│   │   ├── cars/[id]/             # Car detail page
│   │   ├── bookings/              # My Bookings page
│   │   ├── booking/success/       # Booking success + invoice page
│   │   ├── actions/
│   │   │   ├── bookingActions.ts  # Server actions: create/cancel/update bookings
│   │   │   ├── carActions.ts      # Server actions: CRUD for cars
│   │   │   ├── couponActions.ts   # Server actions: validate/manage coupons
│   │   │   └── reviewActions.ts   # Server actions: create/delete reviews
│   │   ├── api/
│   │   │   ├── stripe/checkout/   # POST: create Stripe checkout session
│   │   │   ├── stripe/webhook/    # POST: handle Stripe payment events
│   │   │   ├── upload/            # POST: local image file upload
│   │   │   └── admin/export-bookings/ # GET: export all bookings as CSV
│   │   └── admin/
│   │       ├── layout.tsx         # Admin layout with AdminSidebar
│   │       ├── page.tsx           # Dashboard (stats + charts + recent bookings)
│   │       ├── cars/              # Car list, Add car, Edit car
│   │       ├── bookings/          # All bookings management
│   │       ├── calendar/          # Visual booking calendar
│   │       ├── coupons/           # Coupon CRUD
│   │       ├── customers/         # Customer directory
│   │       └── sign-in/           # Clerk sign-in page
│   └── components/
│       ├── SiteLayout.tsx         # Conditionally renders Navbar+Footer (not on /admin)
│       ├── Navbar.tsx             # Public navbar with hamburger menu
│       ├── Footer.tsx             # Site footer
│       ├── SearchBar.tsx          # Car search + filter form
│       ├── CarImage.tsx           # Smart image with local fallback
│       ├── CarGallery.tsx         # Multi-image gallery for detail page
│       ├── BookingForm.tsx        # Full booking form (dates, coupon, license)
│       ├── AvailabilityCalendar.tsx # Shows booked dates on car detail page
│       ├── BookingStatusSelect.tsx # Admin: dropdown to change booking status
│       ├── CancelBookingButton.tsx # Customer self-cancel button
│       ├── DepositToggle.tsx      # Admin: toggle deposit paid status
│       ├── InvoiceDownloadButton.tsx # Client: generates + downloads PDF invoice
│       ├── PayOnlineButton.tsx    # Client: initiates Stripe checkout
│       ├── ReviewForm.tsx         # Car review submission form
│       ├── StarRating.tsx         # Reusable star rating display
│       ├── MultiImageUpload.tsx   # Multi-image uploader (local)
│       ├── AddCarForm.tsx         # Admin: add new car form
│       ├── EditCarForm.tsx        # Admin: edit car form
│       ├── AdminSidebar.tsx       # Admin sidebar (hamburger on mobile)
│       ├── AdminBookingCalendar.tsx # FullCalendar-based booking view
│       ├── RevenueChart.tsx       # Recharts revenue + booking charts
│       ├── LanguageSwitcher.tsx   # EN/SI toggle
│       ├── LocaleProvider.tsx     # Context for language state
│       ├── ThemeToggle.tsx        # Dark/light mode toggle
│       └── Providers.tsx          # next-themes ThemeProvider wrapper
```

---

## 5. Public Features

### 5.1 Home Page — Car Listing

**File:** `src/app/page.tsx`

- Full-screen hero section with background image, gradient overlay, and trust badges
- "How It Works" 3-step section
- Fleet grid showing all available cars with image, price, type, seats, transmission
- Each car card links to the detail page
- Filtered results update live via URL search params (server-side rendering)

### 5.2 Search & Filter

**File:** `src/components/SearchBar.tsx`

Customers can filter cars by:
- **Brand / Model** — text search (partial match, case-insensitive)
- **Type** — Hybrid, Electric, Petrol, Diesel
- **Category** — Budget, Standard, Premium, SUV, Van
- **Date Range** — From / To dates (hides cars already booked for those dates)

The filter logic excludes cars with overlapping confirmed bookings for the selected date range. All filters are reflected in the URL query string for shareable links.

### 5.3 Car Detail Page

**File:** `src/app/cars/[id]/page.tsx`

Shows full details for a single car:
- Car gallery (multi-image with thumbnail switcher)
- Name, brand, category, type, transmission, seats
- Price per day + weekend surcharge badge (if applicable)
- Mileage limit and extra charge per km (if set)
- Feature tags (A/C, GPS, Bluetooth, etc.)
- Availability calendar (showing booked dates)
- Booking form
- Customer reviews section with average star rating

SEO: `generateMetadata` dynamically generates `<title>`, `<description>`, Open Graph, and Twitter card tags per car.

### 5.4 Car Gallery (Multi-Image)

**File:** `src/components/CarGallery.tsx`

- Main large image with blue gradient placeholder always visible behind
- Thumbnail row to switch between images
- Local fallback: tries `/car-images/{name}.png` if the stored URL fails
- `onError` chain: remote URL → local file → hide image
- Responsive heights: `h-56` (mobile) → `h-72` (sm) → `h-96` (md+)

### 5.5 Booking Form

**File:** `src/components/BookingForm.tsx`

Fields:
| Field | Required | Notes |
|---|---|---|
| Full Name | ✅ | |
| Phone Number | ✅ | Used as customer identifier |
| Email | ❌ | For confirmation email |
| Pick-up Date | ✅ | Date picker |
| Return Date | ✅ | Must be after pick-up |
| Driving License | ❌ | Image upload via Cloudinary |
| Coupon Code | ❌ | Live validation against DB |

Price Calculation:
```
Days = endDate − startDate (ceil)
Base Total = Days × pricePerDay
Final Total = Base Total − Discount Amount
Deposit (30%) = ceil(Final Total × 0.30)
Balance (70%) = paid on pickup
```

After submission → redirects to `/booking/success?bookingId=...`

### 5.6 Availability Calendar

**File:** `src/components/AvailabilityCalendar.tsx`

- Displayed on the car detail page
- Shows all confirmed/pending bookings as blocked date ranges
- Highlights today's date
- Customers can see which dates are unavailable before booking

### 5.7 Coupon / Discount System

**File:** `src/app/actions/couponActions.ts`, `src/components/BookingForm.tsx`

- Customer types a coupon code in the booking form → clicks **Apply**
- System validates: code exists, is active, not expired, not over max uses
- Discount percent applied to the total → new price shown instantly in the form
- On booking creation, `usedCount` increments automatically
- Coupons are case-insensitive (stored + validated as uppercase)

### 5.8 Deposit Payment (Stripe)

**Files:** `src/app/api/stripe/checkout/route.ts`, `src/app/api/stripe/webhook/route.ts`, `src/components/PayOnlineButton.tsx`

- On the booking success page, customer can pay the 30% deposit online via Stripe
- System creates a Stripe Checkout Session for `depositAmount` in LKR
- Customer is redirected to Stripe's hosted payment page
- On success, Stripe webhook fires → booking's `paymentStatus` set to `paid`, `depositPaid` = true
- Webhook signature is verified for security
- Gracefully disabled if `STRIPE_SECRET_KEY` is not configured

### 5.9 Booking Success Page

**File:** `src/app/booking/success/page.tsx`

Shown after booking is created. Displays:
- Booking confirmation with reference number (last 8 chars of ID)
- Car name, pick-up/return dates, duration, total price
- Deposit amount and balance
- Applied coupon and discount (if any)
- Actions: **Download Invoice (PDF)**, **Pay Advance Online**, **View My Bookings**, **Back to Home**

### 5.10 Invoice PDF Download

**File:** `src/components/InvoiceDownloadButton.tsx`

- Generated entirely on the client side using **jsPDF** + **jspdf-autotable**
- No server call needed
- Contains: CarRent SL header, booking reference, customer details, car info, date range, price breakdown, deposit/balance split, footer

### 5.11 My Bookings Page

**File:** `src/app/bookings/page.tsx`

- Customers enter their **phone number** to look up their bookings (no login needed)
- Shows all bookings for that phone number
- Displays: car name + image, dates, status badge, price, deposit status
- Cancel button available for upcoming (not yet started) bookings

### 5.12 Self-Cancel Booking

**File:** `src/components/CancelBookingButton.tsx`, `src/app/actions/bookingActions.ts`

- Customer can cancel their own booking from the My Bookings page
- Rules: booking must not have already started (`startDate > now()`)
- On cancel: status set to `cancelled`, cancellation email + SMS sent automatically
- Database revalidated so calendar reflects the freed dates

### 5.13 Car Reviews & Ratings

**Files:** `src/components/ReviewForm.tsx`, `src/components/StarRating.tsx`, `src/app/actions/reviewActions.ts`

- Any visitor can submit a review on a car's detail page
- Fields: Name, Phone, Star rating (1–5), Comment
- Reviews displayed in reverse chronological order
- Average rating calculated and shown near the car title
- Admin can delete reviews from the admin panel (not yet implemented as a UI page but action exists)

### 5.14 About Page

**File:** `src/app/about/page.tsx`

Static page with company info, mission, and team.

### 5.15 Contact Page

**File:** `src/app/contact/page.tsx`

Static page with contact details and a contact form.

---

## 6. Notifications

### 6.1 Email (Resend)

**File:** `src/lib/email.ts`

HTML emails sent for:
| Event | Trigger |
|---|---|
| **Booking Confirmation** | After `createBooking()` succeeds |
| **Booking Cancellation** | After `cancelBooking()` succeeds |

Email content includes: car name, dates, duration, total price, booking reference. Styled with inline CSS (dark blue header, table layout).

**Config:**
```env
RESEND_API_KEY=re_xxxx
FROM_EMAIL=CarRent SL <bookings@yourdomain.com>
```
If `RESEND_API_KEY` is not set, email sending is silently skipped (fire-and-forget).

### 6.2 SMS / WhatsApp (Twilio)

**File:** `src/lib/sms.ts`

SMS/WhatsApp messages sent for:
| Event | Trigger |
|---|---|
| **Booking Confirmation** | After `createBooking()` succeeds |
| **Booking Cancellation** | After `cancelBooking()` succeeds |

Message includes: customer name, car name, dates, total price, reference number, booking URL.

**Config:**
```env
TWILIO_ACCOUNT_SID=ACxxxx
TWILIO_AUTH_TOKEN=xxxx
TWILIO_FROM_NUMBER=+1xxxxxxxxxx   # or whatsapp:+1xxxxxxxxxx
```
Gracefully skipped if credentials are missing or placeholder values.

---

## 7. Admin Panel

Protected by Clerk authentication. Access via `/admin`.

### 7.1 Authentication (Clerk)

**File:** `src/middleware.ts`

- All `/admin/*` routes are protected by Clerk middleware
- Unauthenticated users are redirected to `/admin/sign-in`
- Sign-in page uses Clerk's hosted `<SignIn>` component
- `UserButton` (avatar + sign-out) shown in the sidebar footer

### 7.2 Admin Dashboard

**File:** `src/app/admin/page.tsx`

**Stat Cards (top row):**
| Metric | Calculation |
|---|---|
| Total Cars | Count of all cars |
| Available Cars | Cars with `isAvailable = true` |
| Total Bookings | Count of all bookings |
| Confirmed | Bookings with `status = "confirmed"` |
| Total Revenue | Sum of `totalPrice` for non-cancelled bookings |
| Avg Revenue | Total revenue ÷ booking count |

**Charts** (`src/components/RevenueChart.tsx` using Recharts):
- **Revenue Over Time** — AreaChart of monthly revenue
- **Bookings Over Time** — BarChart of monthly booking counts

**Recent Bookings Table** — last 10 bookings with status badge and price.

### 7.3 Car Management

**Files:** `src/app/admin/cars/page.tsx`, `src/components/AddCarForm.tsx`, `src/components/EditCarForm.tsx`

Features:
- View all cars in a table (name, brand, type, price, seats, status)
- **Add New Car** form with all fields
- **Edit Car** — pre-filled form with existing values
- **Delete Car** — removes car and all associated data
- **Toggle Availability** — mark car as available/unavailable

Car form fields:
- Name, Brand
- Price Per Day (LKR)
- Type (Hybrid / Electric / Petrol / Diesel)
- Transmission (Automatic / Manual)
- Seats
- Category (Budget / Standard / Premium / SUV / Van)
- Mileage Limit Per Day (km)
- Extra Charge Per Km (LKR)
- Weekend Surcharge (%)
- Feature Tags (multi-select: A/C, GPS, Bluetooth, USB, Sunroof, Backup Camera, Child Seat, 4WD, Cruise Control)
- Images (multi-image upload via local file store)

### 7.4 Booking Management

**File:** `src/app/admin/bookings/page.tsx`

- Full table of all bookings with: customer, car, dates, price, deposit status, status
- Stat summary bar: Total, Pending, Confirmed, Cancelled, Total Revenue
- **Update Status** — dropdown to change: `pending → confirmed → active → completed → cancelled`
- **Toggle Deposit Paid** — checkbox per booking (`src/components/DepositToggle.tsx`)
- **Export CSV** — downloads all bookings as a `.csv` file (button calls `/api/admin/export-bookings`)
- Table is horizontally scrollable on mobile

### 7.5 Booking Calendar

**File:** `src/app/admin/calendar/page.tsx`, `src/components/AdminBookingCalendar.tsx`

- Visual calendar showing all bookings as date-range events
- Built on **FullCalendar**
- Color-coded by status (pending = yellow, confirmed = blue, active = green, completed = gray, cancelled = red)
- Click event → alert with booking details

### 7.6 Coupon Management

**File:** `src/app/admin/coupons/page.tsx`

- Create new coupons: Code, Discount %, Max Uses, Expiry Date
- View all coupons in a table: code, discount, uses (used/max), expiry, status
- **Toggle Active/Inactive** per coupon
- **Delete** coupon

Validation rules:
- Code is stored as uppercase
- Discount must be 1–100%
- `maxUses` defaults to 100 if not set

### 7.7 Customer Directory

**File:** `src/app/admin/customers/page.tsx`

- Lists all unique customers derived from the bookings table
- Shows: name, phone, email, number of bookings, total spent (LKR), last booking date
- Search by name or phone
- Clicking a customer shows their booking history

### 7.8 CSV Export

**File:** `src/app/api/admin/export-bookings/route.ts`

Exports all bookings as a CSV file with these columns:
`Booking ID, Customer Name, Phone, Email, Car, Brand, Pick-up Date, Return Date, Days, Total Price, Deposit Amount, Deposit Paid, Discount Amount, Coupon Code, Payment Status, Status, License URL, Created At`

Triggered by a button on the Bookings page.

---

## 8. API Routes

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/stripe/checkout` | Create Stripe checkout session for deposit payment |
| `POST` | `/api/stripe/webhook` | Handle `checkout.session.completed` event from Stripe |
| `POST` | `/api/upload` | Upload image file to `public/car-images/` |
| `GET` | `/api/admin/export-bookings` | Export all bookings as CSV |

---

## 9. UI / UX Features

### 9.1 Dark Mode

**Files:** `src/components/ThemeToggle.tsx`, `src/components/Providers.tsx`, `src/app/globals.css`

- Powered by **next-themes**
- Toggle button in the Navbar (sun/moon icon)
- CSS variables defined in `globals.css` using `@custom-variant dark`
- System preference respected on first load

### 9.2 Bilingual (Sinhala / English)

**Files:** `src/lib/translations.ts`, `src/components/LanguageSwitcher.tsx`, `src/components/LocaleProvider.tsx`

- Full UI translation for English (`en`) and Sinhala (`si`)
- Translatable keys: nav, home hero, booking form labels, success page, about page
- `LocaleProvider` context stores current locale
- `LanguageSwitcher` component (EN | සි) in Navbar — hidden on very small screens, shown in mobile menu drawer
- `useLocale()` hook used in components to get current language

### 9.3 Fully Responsive (Mobile-First)

All pages and components are responsive:

| Page/Component | Mobile Adaptation |
|---|---|
| Navbar | Hamburger menu with slide-out drawer |
| SearchBar | `grid-cols-1` on mobile, `grid-cols-2` on sm, 6-col on md+ |
| Home Hero | `text-3xl` → `text-5xl` → `text-7xl` |
| Car Grid | `grid-cols-1` → `grid-cols-2` → `grid-cols-3` |
| Footer | `grid-cols-2` → `grid-cols-4` |
| Admin Sidebar | Fixed top bar with hamburger on mobile (`< lg`), fixed left sidebar on desktop (`>= lg`) |
| Admin Tables | Wrapped in `overflow-x-auto` for horizontal scroll |
| Admin Charts | `overflow-hidden min-w-0` containers to prevent Recharts overflow |
| All Admin Headings | `text-2xl sm:text-3xl` |
| Admin Header Rows | `flex flex-wrap` with `gap-3` |

### 9.4 SEO Metadata

**File:** `src/app/layout.tsx`, `src/app/cars/[id]/page.tsx`, `src/app/bookings/page.tsx`

Root metadata (all pages):
- Default title: `CarRent SL | Best Car Rental Service`
- Title template: `{Page Name} | CarRent SL`
- Description, keywords, Open Graph (title, description, URL, siteName), Twitter card, robots

Car detail page (dynamic):
- Title: `Rent {Car Name} | CarRent SL`
- Description: `Book the {Car Name} for just Rs. {price}/day. {seats} seats, {type}, {transmission}.`
- Open Graph image: car's primary image URL
- Twitter card: `summary_large_image`

---

## 10. Image Handling

**Files:** `src/components/CarImage.tsx`, `src/components/CarGallery.tsx`, `src/app/api/upload/route.ts`

**Storage:**
- Images uploaded via `POST /api/upload` are saved to `public/car-images/{filename}`
- Accessible at `/car-images/{filename}`

**Fallback Chain (CarImage.tsx):**
1. Use `src` prop (Cloudinary URL or stored URL)
2. If error → try `/car-images/{name}.png` (local file)
3. If both fail → hide image element

**Naming Convention:**
- Local file must match `car.name` exactly (e.g. `Nissan Leaf.png`, `Toyota Axio.png`)
- `car.name` already includes brand (no need to prepend brand separately)

**Gallery (CarGallery.tsx):**
- Main image + thumbnail strip
- Blue gradient gradient always visible behind image
- Thumbnails are clickable to switch main image
- Each thumbnail also has the same fallback chain

---

## 11. Environment Variables

Create a `.env` file at the project root:

```env
# ── Database ──────────────────────────────────────────────
DATABASE_URL="mongodb+srv://user:password@cluster.mongodb.net/car-rental"

# ── Clerk (Auth) ──────────────────────────────────────────
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_xxxx
CLERK_SECRET_KEY=sk_live_xxxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/admin/sign-in
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/admin

# ── Stripe (Payments) ─────────────────────────────────────
STRIPE_SECRET_KEY=sk_live_xxxx          # or sk_test_xxxx for testing
STRIPE_WEBHOOK_SECRET=whsec_xxxx

# ── Resend (Email) ────────────────────────────────────────
RESEND_API_KEY=re_xxxx
FROM_EMAIL=CarRent SL <bookings@yourdomain.com>

# ── Twilio (SMS/WhatsApp) ─────────────────────────────────
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_FROM_NUMBER=+1xxxxxxxxxx

# ── App ───────────────────────────────────────────────────
NEXT_PUBLIC_URL=https://yourdomain.com
```

> **Note:** Stripe, Resend, and Twilio are all optional. The system gracefully skips those features if keys are not set.

---

## 12. Running the Project

### Install Dependencies
```bash
npm install
```

### Generate Prisma Client
```bash
npx prisma generate
```

### Development Server
```bash
npm run dev
```
Runs on `http://localhost:3000`

### Production Build
```bash
npm run build
npm run start
```

### Stripe Webhook (Local Testing)
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

---

## Feature Summary Table

| # | Feature | Status |
|---|---|---|
| 1 | Car listing with search & filter | ✅ |
| 2 | Date-range availability filter | ✅ |
| 3 | Car detail page with gallery | ✅ |
| 4 | Multi-image gallery with fallback | ✅ |
| 5 | Booking form (name, phone, dates) | ✅ |
| 6 | Availability calendar on detail page | ✅ |
| 7 | Coupon / discount system | ✅ |
| 8 | 30% deposit calculation | ✅ |
| 9 | Stripe online deposit payment | ✅ |
| 10 | Stripe webhook for payment confirmation | ✅ |
| 11 | Booking success page | ✅ |
| 12 | PDF invoice download (jsPDF) | ✅ |
| 13 | My Bookings page (phone lookup) | ✅ |
| 14 | Customer self-cancel booking | ✅ |
| 15 | Email confirmation (Resend) | ✅ |
| 16 | Email cancellation (Resend) | ✅ |
| 17 | SMS confirmation (Twilio) | ✅ |
| 18 | SMS cancellation (Twilio) | ✅ |
| 19 | Car reviews & star ratings | ✅ |
| 20 | Dark mode | ✅ |
| 21 | Sinhala / English bilingual UI | ✅ |
| 22 | Fully mobile responsive (public) | ✅ |
| 23 | Admin authentication (Clerk) | ✅ |
| 24 | Admin dashboard with stats + charts | ✅ |
| 25 | Admin car CRUD (add/edit/delete) | ✅ |
| 26 | Multi-image car upload | ✅ |
| 27 | Admin booking management | ✅ |
| 28 | Admin deposit paid toggle | ✅ |
| 29 | Admin status update (5 statuses) | ✅ |
| 30 | Admin booking calendar (FullCalendar) | ✅ |
| 31 | Admin coupon management | ✅ |
| 32 | Admin customer directory | ✅ |
| 33 | CSV export of all bookings | ✅ |
| 34 | SEO metadata (dynamic per car) | ✅ |
| 35 | Mobile responsive admin panel | ✅ |
| 36 | Driving license image upload | ✅ |
| 37 | Mileage limit + extra charge per km | ✅ |
| 38 | Weekend surcharge percentage | ✅ |
| 39 | Car feature tags | ✅ |
| 40 | Car categories (Budget/Premium/SUV…) | ✅ |

---

*Documentation generated: February 22, 2026*
