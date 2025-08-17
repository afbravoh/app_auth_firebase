# Full Stack Developer Test – Dashboard App

This project is a **Full Stack web application** built as part of a coding assessment.  
It implements **authentication with Google SSO**, **protected routes**, a **dashboard with charts and tables**, and follows **clean architecture & atomic UI design**.

---

## 🚀 Tech Stack

- **[Next.js 14 (App Router)](https://nextjs.org/)** – React framework with SSR/SSG support
- **[Tailwind CSS](https://tailwindcss.com/)** – Utility-first styling
- **[Firebase Authentication](https://firebase.google.com/docs/auth)** – Google SSO and session cookies
- **[Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)** – Secure session verification on the server
- **[Zustand](https://github.com/pmndrs/zustand)** – Lightweight global state management
- **[Recharts](https://recharts.org/)** – Declarative charts
- **TypeScript** – Strongly typed components and modules
- **Atomic UI Components** – Reusable and accessible UI primitives under `/ui`

---

## 📂 Project Structure

```
src/
 ├─ app/
 │   ├─ (public)/login       → Public route (login page)
 │   ├─ (protected)/dashboard → Protected dashboard pages
 │   ├─ api/auth/session     → API routes for login/logout
 │   ├─ layout.tsx           → Root layout
 │   └─ page.tsx             → Redirects `/` → `/login`
 │
 ├─ modules/
 │   └─ auth/                → Firebase client & admin setup
 │
 ├─ stores/                  → Zustand global stores
 ├─ ui/                      → Atomic UI components (Button, Input, Table, Charts…)
 └─ styles/                  → Tailwind global styles
```

---

## 🔑 Features

- 🔒 **Secure Authentication**
    - Google Sign-In via Firebase Auth
    - Server-verified session cookies
    - Middleware for route protection (`/dashboard`)

- 📊 **Dashboard**
    - Responsive charts (line, bar, area) using Recharts
    - Paginated and sortable table with Zustand state management
    - Atomic UI primitives for buttons, inputs, selects, etc.

- 🧩 **Clean Architecture**
    - Separation of concerns (`modules`, `stores`, `ui`)
    - Server/Client component boundaries respected
    - Accessibility-friendly UI (aria labels, focus rings, semantic HTML)

---

## ⚙️ Prerequisites

- **Node.js v21.6.0**
- **npm v10.2.4**

You’ll also need a Firebase project with **Google Authentication** enabled.

---

## 🛠️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd <repo-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
    - Create a Firebase project: https://console.firebase.google.com
    - Enable **Google Sign-In** under Authentication → Sign-in Methods.
    - Get your **Firebase Client SDK config** (API Key, Auth Domain, etc.).
    - Generate a **Service Account Key (JSON)** for Firebase Admin.

   Create a `.env.local` file in the root:

   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_CLIENT_EMAIL=your_service_account_email
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nXXXX\n-----END PRIVATE KEY-----\n"
   ```

   ⚠️ Make sure `FIREBASE_PRIVATE_KEY` keeps `\n` line breaks.

4. **Run the development server**
   ```bash
   npm run dev
   ```

   App will be available at:  
   👉 http://localhost:3000

---

## 🧪 Running the App

- Visit `/login` → Sign in with Google
- Authenticated users will be redirected to `/dashboard`
- `/dashboard` is fully protected (checked via middleware and Firebase Admin)
- Click **Logout** in the header to clear session and return to `/login`

---

## 📦 Build for Production

```bash
npm run build
npm run start
```

---

## ✅ Good Practices in this Project

- 🔐 **Secure session cookies** (httpOnly, sameSite, secure)
- 🧩 **Atomic UI** for reusability and scalability
- 📚 **Zustand store** for predictable global state
- 🧑‍🦽 **Accessibility**: focus states, aria attributes, semantic HTML
- ♻️ **Server-side session validation** with Firebase Admin
- 🌐 **Middleware** ensures no protected route is accessible without auth

---

## 👨‍💻 Andres Felipe Bravo Hernandez

Developed as part of a **Full Stack Developer technical assessment**.  
Clean, secure, and production-ready by design.
