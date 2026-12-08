# Admin Dashboard Guide

Manage your projects, engineering tools, contact messages, and profile settings from the built-in admin panel.

---

## 1. Logging In

1. Visit `/admin/login` on your live site (or `http://localhost:3000/admin/login` locally).
2. Enter your Supabase Auth email and password.
3. Only accounts listed in `public.admin_users` can access `/admin`.
4. To sign out, click **Sign Out** in the admin sidebar/header.

---

## 2. Adding a New Project

1. Go to **Admin → Projects → New Project** (`/admin/projects/new`).
2. Fill in the **English** and **Arabic** fields:
   - **Title (EN / AR)**
   - **Slug**: lowercase letters, numbers, and hyphens only (e.g., `front-upright-v2`)
   - **Category**: select from Suspension, Steering, Brackets, etc.
   - **Summary (EN / AR)**
   - **Tags & Tools**: comma-separated or list items (e.g., `SolidWorks, GD&T, Aluminum 6061`)
   - **Key Specifications**: up to 6 spec rows (label & value in EN and AR)
3. **Thumbnail & Gallery Images**:
   - Upload a primary **Thumbnail** and optional gallery views.
   - Add descriptive **Alt Text (EN / AR)** for accessibility and SEO.
4. **3D Model (Optional)**:
   - Upload a `.glb` file to enable the interactive **3D Model Viewer** on the project page.
5. **Status & Visibility**:
   - Set **Status** to `draft` while preparing, or `published` to show it on the public site.
   - Toggle **Featured** if you want it highlighted.
6. Click **Save Project**. Public pages revalidate automatically.

---

## 3. Editing or Deleting a Project

- **Edit**: Go to **Admin → Projects**, click a project, update fields, and save.
- **Quick Toggles**: Toggle **Published / Draft** or **Featured** directly from the projects list.
- **Delete**: Click **Delete** on a project. This also removes its uploaded images and `.glb` file from Supabase Storage.

---

## 4. Managing Tools

1. Go to **Admin → Tools** (`/admin/tools`).
2. Add or edit tools with:
   - **Name** (e.g., `SolidWorks`)
   - **Category (EN / AR)**
   - **Icon key** (`solidworks`, `vba`, `autocad`, `matlab`, `arduino`) or a custom image URL
   - **Proficiency Level (`0–100`)** and **Level Label (EN / AR)**
3. Use the reorder controls to change the display order on the home page.

---

## 5. Reading Messages

1. Go to **Admin → Messages** (`/admin/messages`).
2. Unread inquiries submitted via the Contact form appear at the top.
3. Click **Mark as Read / Unread** to organize your inbox, or **Delete** spam/old messages.

---

## 6. Updating Settings (Hero, About, Contact, CV & Photo)

1. Go to **Admin → Settings** (`/admin/settings`).
2. Update any of the following in English and Arabic:
   - **Owner Name & Hero Title / Tagline**
   - **About Bio**
   - **Contact Details**: Email, WhatsApp link, LinkedIn URL, GitHub URL
   - **CV URL**: upload or paste the link to your latest PDF CV
   - **Profile Photo**: upload a new portrait photo
3. Click **Save Settings** to publish changes immediately.

---

## Tips for Good Project Images & 3D Models

- **Aspect Ratio**: Use **16:10** (e.g., `1600 × 1000 px` or `1280 × 800 px`) so cards and the project gallery crop cleanly without cutting off CAD geometry.
- **Format & Size**: Export renders as **PNG** or **WebP** and keep each image under **500 KB** for fast mobile loading.
- **Lighting & Background**: Render SolidWorks views against a clean neutral or dark studio background so they blend naturally with both Dark and Light themes.
- **3D `.glb` Models**: Keep `.glb` exports under **5–10 MB** (decimate high-poly fillets if needed) so mobile visitors can load and rotate them smoothly.
