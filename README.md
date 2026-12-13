# InkCraft Studio — Writing Services Website

A modern, responsive, frontend-only Writing Services Agency website built with **React + Vite**, **LocalStorage** persistence, **Lucide React** icons, and direct **WhatsApp Click-to-Chat** ordering.

Visitors can browse categories, search services, view INR pricing, and place orders directly on WhatsApp without any customer login or backend database. An integrated, credential-protected Admin Dashboard lets you manage categories, services, prices, website copy, and JSON backups directly in the browser.

---

## Features

- **Public Homepage (No Login Required):** Hero section, category-organized service catalog, search by service name/keyword, category filter pills, About Us section, Contact section, and floating WhatsApp button.
- **Dynamic WhatsApp Ordering:** Clicking **Order Now** on any service opens `https://wa.me/<number>?text=<encoded_message>` prefilled with the selected Category Name, Service Name, Description, and INR Price.
- **Discreet Admin Portal:** Accessible via the subtle **Admin** icon in the top-right navbar (or `/admin` route), protected by frontend credentials configured in `src/config/adminConfig.js`.
- **Admin Dashboard:**
  - **Dashboard Overview:** Total categories, total services, active vs. unavailable breakdown.
  - **Manage Categories:** Add, edit, and delete categories with optional icons and safe confirmation explaining associated services.
  - **Manage Services:** Add, edit, delete services, update INR prices, toggle availability status, and filter/search services.
  - **Website Settings & Backups:** Edit website name, logo monogram, hero heading/description, WhatsApp number, About Us content, and contact details. Export/import JSON backups and reset to default sample data with confirmation.

---

## Project Structure

```text
src/
  admin/
    DashboardOverview.jsx
    ManageCategories.jsx
    ManageServices.jsx
    WebsiteSettings.jsx
  components/
    AboutSection.jsx
    CategorySection.jsx
    ConfirmModal.jsx
    ContactSection.jsx
    Footer.jsx
    Hero.jsx
    Navbar.jsx
    ServiceCard.jsx
    WhatsAppButton.jsx
  config/
    adminConfig.js
    defaultData.js
  context/
    WebsiteContext.jsx
  pages/
    AdminDashboard.jsx
    AdminLogin.jsx
    Home.jsx
  styles/
    admin.css
    global.css
  utils/
    icons.js
    storage.js
    whatsapp.js
  App.jsx
  main.jsx
```

---

## Running Locally

### Prerequisites
- Node.js 18+ and npm

### Steps
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown in the terminal (typically `http://localhost:5173`).
4. Build for production:
   ```bash
   npm run build
   ```
5. Preview the production build locally:
   ```bash
   npm run preview
   ```

---

## Admin Credentials

Default credentials (configured in `src/config/adminConfig.js`):
- **Username:** `Rootuser`
- **Password:** `123Rootuser`

Update `src/config/adminConfig.js` before deploying to change these credentials.

---

## Important Deployment & Storage Limitation

This application uses **browser LocalStorage** (`inkcraft_website_data_v1`) rather than a backend server or cloud database:

- **Browser-Specific Storage:** Changes made in the Admin Dashboard are saved to LocalStorage in the **current browser on the current device**.
- **No Automatic Cross-Device Sync:** Edits made in your admin browser will **not** automatically appear on other visitors' browsers or devices.
- **Recommended Workflow for Publishing Updates:** If you want permanent updates for all visitors, either update `src/config/defaultData.js` and redeploy, or use **Export JSON Backup** / **Import JSON Backup** when transferring data between browsers.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or use the Vercel CLI).
2. Import the project in the [Vercel Dashboard](https://vercel.com/new):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included to rewrite routes (such as `/admin`) cleanly to `index.html`.
4. Click **Deploy**.

