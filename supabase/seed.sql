-- ==============================================================================
-- seed.sql
-- Initial seed data matching Phase 2 mock portfolio data.
-- ==============================================================================

-- 1. Site Settings (Single Row)
INSERT INTO public.site_settings (
  id,
  owner_name_en,
  owner_name_ar,
  hero_title_en,
  hero_title_ar,
  hero_tagline_en,
  hero_tagline_ar,
  about_en,
  about_ar,
  email,
  whatsapp,
  linkedin,
  github,
  cv_url,
  profile_photo_url
) VALUES (
  1,
  'Shehap El-Din Hussein',
  'شهاب الدين حسين',
  'Autotronics Student | SolidWorks Designer',
  'طالب هندسة أوتوترونكس | مصمم SolidWorks',
  'Formula Student Suspension & Steering Prototypes',
  'نماذج أولية لأنظمة التعليق والتوجيه لسيارات Formula Student',
  'First-year Autotronics student at HIT, Cairo, designing suspension and steering CAD parts for the HIT Racing Team (Formula Student UK).',
  'طالب سنة أولى أوتوترونكس بالمعهد التكنولوجي العالي (HIT) بالقاهرة، أصمم أجزاء التعليق والتوجيه لفريق HIT للسباقات (Formula Student UK).',
  'shehaphussein488@gmail.com',
  'https://wa.me/201091424332',
  'https://www.linkedin.com',
  'https://github.com',
  '',
  '/me.png'
)
ON CONFLICT (id) DO NOTHING;

-- 2. Categories
INSERT INTO public.categories (slug, name_en, name_ar, sort_order) VALUES
  ('suspension', 'Suspension', 'التعليق', 1),
  ('steering', 'Steering', 'التوجيه', 2),
  ('brackets', 'Brackets', 'الدعامات', 3)
ON CONFLICT (slug) DO NOTHING;

-- 3. Projects
INSERT INTO public.projects (
  slug, title_en, title_ar, summary_en, summary_ar, category_id,
  tags, tools, specs, thumbnail_url, model_url, featured, status, sort_order
)
SELECT
  'wishbone-a-arm',
  'Wishbone (A-Arm)',
  'ذراع تعليق مزدوج (Wishbone A-Arm)',
  'Prototype double-wishbone arm with two tubular legs meeting at a single upper joint and flat mounting pads at each lower end.',
  'نموذج أولي لذراع تعليق مزدوج بساقين أنبوبيتين تلتقيان في مفصل علوي واحد مع قواعد تثبيت مسطحة.',
  c.id,
  ARRAY['SolidWorks', 'Suspension', 'Tubular'],
  ARRAY['SolidWorks', 'Weldments', 'Technical Drawings'],
  '[
    {"label_en":"Geometry","label_ar":"الهندسة","value_en":"Two tubular legs, single apex joint","value_ar":"ساقان أنبوبيتان بمفصل علوي"},
    {"label_en":"Mounts","label_ar":"نقاط التثبيت","value_en":"Flat pad at each lower end","value_ar":"قاعدة مسطحة بكل طرف سفلي"},
    {"label_en":"Target","label_ar":"التطبيق","value_en":"HIT Racing Team (FSUK)","value_ar":"فريق HIT للسباقات (FSUK)"},
    {"label_en":"Status","label_ar":"الحالة","value_en":"CAD Prototype","value_ar":"نموذج CAD أولي"}
  ]'::jsonb,
  '/projects/wishbone.svg',
  NULL,
  TRUE,
  'published',
  1
FROM public.categories c WHERE c.slug = 'suspension'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects (
  slug, title_en, title_ar, summary_en, summary_ar, category_id,
  tags, tools, specs, thumbnail_url, model_url, featured, status, sort_order
)
SELECT
  'steering-upright',
  'Upright',
  'حامل محور العجلة (Upright)',
  'Prototype wheel upright body featuring top and bottom suspension pickup bores and an integrated steering side arm.',
  'نموذج أولي لحامل العجلة مزود بفتحات تثبيت علوية وسفلية وذراع توجيه جانبي مدمج.',
  c.id,
  ARRAY['SolidWorks', 'Steering', 'Machined'],
  ARRAY['SolidWorks', '3D Part Modeling', 'GD&T'],
  '[
    {"label_en":"Pickups","label_ar":"نقاط الربط","value_en":"Top & bottom bores","value_ar":"ثقوب علوية وسفلية"},
    {"label_en":"Steering","label_ar":"التوجيه","value_en":"Integrated side arm","value_ar":"ذراع جانبي مدمج"},
    {"label_en":"Target","label_ar":"التطبيق","value_en":"HIT Racing Team (FSUK)","value_ar":"فريق HIT للسباقات (FSUK)"},
    {"label_en":"Status","label_ar":"الحالة","value_en":"CAD Prototype","value_ar":"نموذج CAD أولي"}
  ]'::jsonb,
  '/projects/upright.svg',
  NULL,
  TRUE,
  'published',
  2
FROM public.categories c WHERE c.slug = 'steering'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects (
  slug, title_en, title_ar, summary_en, summary_ar, category_id,
  tags, tools, specs, thumbnail_url, model_url, featured, status, sort_order
)
SELECT
  'coilover-damper',
  'Coilover Damper',
  'ممتص صدمات لولبي (Coilover)',
  'Prototype coilover assembly with a helical spring over the damper body and clevis through-hole mounts at both ends.',
  'تجميعة أولية لممتص صدمات بنابض حلزوني حول جسم المخمد مع وصلات تثبيت مثقوبة في الطرفين.',
  c.id,
  ARRAY['SolidWorks', 'Assembly', 'Suspension'],
  ARRAY['SolidWorks', 'Assemblies', 'Helical Sweep'],
  '[
    {"label_en":"Spring","label_ar":"النابض","value_en":"Coaxial helical coil","value_ar":"نابض حلزوني محوري"},
    {"label_en":"Ends","label_ar":"الأطراف","value_en":"Clevis & through-hole","value_ar":"وصلة شوكية بثقب نافذ"},
    {"label_en":"Target","label_ar":"التطبيق","value_en":"HIT Racing Team (FSUK)","value_ar":"فريق HIT للسباقات (FSUK)"},
    {"label_en":"Status","label_ar":"الحالة","value_en":"CAD Prototype","value_ar":"نموذج CAD أولي"}
  ]'::jsonb,
  '/projects/coilover.svg',
  NULL,
  TRUE,
  'published',
  3
FROM public.categories c WHERE c.slug = 'suspension'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects (
  slug, title_en, title_ar, summary_en, summary_ar, category_id,
  tags, tools, specs, thumbnail_url, model_url, featured, status, sort_order
)
SELECT
  'mounting-bracket',
  'Bracket',
  'دعامة تثبيت (Bracket)',
  'Prototype flat mounting plate featuring four corner through-holes and one central large clearance bore.',
  'نموذج أولي لصفيحة تثبيت مسطحة بأربعة ثقوب جانبية وثقب مركزي كبير.',
  c.id,
  ARRAY['SolidWorks', 'Brackets', 'Sheet/Plate'],
  ARRAY['SolidWorks', '2D Drawings', 'Hole Wizard'],
  '[
    {"label_en":"Profile","label_ar":"الشكل","value_en":"Flat structural plate","value_ar":"صفيحة إنشائية مسطحة"},
    {"label_en":"Pattern","label_ar":"الثقوب","value_en":"4 through-holes + 1 large bore","value_ar":"4 ثقوب تثبيت + ثقب كبير"},
    {"label_en":"Target","label_ar":"التطبيق","value_en":"Chassis / Sub-assembly","value_ar":"الشاسيه والتجميعات الفرعية"},
    {"label_en":"Status","label_ar":"الحالة","value_en":"CAD Prototype","value_ar":"نموذج CAD أولي"}
  ]'::jsonb,
  '/projects/bracket.svg',
  NULL,
  FALSE,
  'published',
  4
FROM public.categories c WHERE c.slug = 'brackets'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects (
  slug, title_en, title_ar, summary_en, summary_ar, category_id,
  tags, tools, specs, thumbnail_url, model_url, featured, status, sort_order
)
SELECT
  'suspension-link',
  'Suspension Link',
  'وصلة تعليق (Suspension Link)',
  'Prototype slender linkage rod with spherical rod-end eyes at both ends for pushrod/tie-rod geometry.',
  'نموذج أولي لذراع ربط رفيع مزود بعين تثبيت في كل طرف لهندسة التعليق والتوجيه.',
  c.id,
  ARRAY['SolidWorks', 'Suspension', 'Linkage'],
  ARRAY['SolidWorks', 'Parametric Modeling'],
  '[
    {"label_en":"Body","label_ar":"الجسم","value_en":"Slender linkage profile","value_ar":"قضيب ربط نحيف"},
    {"label_en":"Ends","label_ar":"الأطراف","value_en":"Eye mount at each end","value_ar":"حلقة تثبيت بكل طرف"},
    {"label_en":"Target","label_ar":"التطبيق","value_en":"HIT Racing Team (FSUK)","value_ar":"فريق HIT للسباقات (FSUK)"},
    {"label_en":"Status","label_ar":"الحالة","value_en":"CAD Prototype","value_ar":"نموذج CAD أولي"}
  ]'::jsonb,
  '/projects/link.svg',
  NULL,
  FALSE,
  'published',
  5
FROM public.categories c WHERE c.slug = 'suspension'
ON CONFLICT (slug) DO NOTHING;

-- 4. Project Images (gallery entries for each seeded project)
INSERT INTO public.project_images (project_id, url, alt_en, alt_ar, sort_order)
SELECT id, thumbnail_url, title_en, title_ar, 1
FROM public.projects
WHERE NOT EXISTS (
  SELECT 1 FROM public.project_images pi WHERE pi.project_id = projects.id
);

-- 5. Tools
INSERT INTO public.tools (name, category_en, category_ar, icon_url, level, level_label, level_label_ar, sort_order)
SELECT v.name, v.cat_en, v.cat_ar, v.icon_url, v.lvl, v.lbl, v.lbl_ar, v.ord
FROM (VALUES
  ('SolidWorks', '3D CAD & Assemblies', 'تصميم ثلاثي الأبعاد وتجميع', 'solidworks', 90, 'Primary', 'أساسي', 1),
  ('SolidWorks VBA', 'Design Automation', 'أتمتة التصميم', 'vba', 70, 'Intermediate', 'متوسط', 2),
  ('AutoCAD', '2D Drafting', 'رسم هندسي ثنائي الأبعاد', 'autocad', 75, 'Intermediate', 'متوسط', 3),
  ('MATLAB', 'Engineering Math', 'تحليل وحسابات هندسية', 'matlab', 60, 'Foundational', 'أساسيات', 4),
  ('Arduino', 'Autotronics & Sensors', 'أوتوترونكس وحساسات', 'arduino', 65, 'Foundational', 'أساسيات', 5)
) AS v(name, cat_en, cat_ar, icon_url, lvl, lbl, lbl_ar, ord)
WHERE NOT EXISTS (SELECT 1 FROM public.tools t WHERE t.name = v.name);
