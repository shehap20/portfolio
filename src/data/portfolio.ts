export type ProjectCategory = "Suspension" | "Steering" | "Brackets";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  thumbnail: string;
  gallery: string[];
  tags: string[];
  summary: LocalizedText;
  tools: string[];
  specs: ProjectSpec[];
  glbUrl?: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: LocalizedText;
  level: LocalizedText;
  percentage: number;
  iconKey: "solidworks" | "vba" | "autocad" | "matlab" | "arduino";
}

export const OWNER_CONTACT = {
  email: "shehaphussein488@gmail.com",
  whatsappUrl: "https://wa.me/201091424332",
  whatsappDisplay: "+20 109 142 4332",
  linkedinUrl: "https://www.linkedin.com",
  githubUrl: "https://github.com",
};

export const PROJECT_CATEGORIES: {
  key: "All" | ProjectCategory;
  label: LocalizedText;
}[] = [
  { key: "All", label: { en: "All", ar: "الكل" } },
  { key: "Suspension", label: { en: "Suspension", ar: "التعليق" } },
  { key: "Steering", label: { en: "Steering", ar: "التوجيه" } },
  { key: "Brackets", label: { en: "Brackets", ar: "الدعامات" } },
];

export const MOCK_PROJECTS: ProjectItem[] = [
  {
    slug: "wishbone-a-arm",
    title: {
      en: "Wishbone (A-Arm)",
      ar: "ذراع تعليق مزدوج (Wishbone A-Arm)",
    },
    category: "Suspension",
    categoryLabel: { en: "Suspension", ar: "التعليق" },
    thumbnail: "/projects/wishbone.svg",
    gallery: ["/projects/wishbone.svg", "/projects/link.svg"],
    tags: ["SolidWorks", "Suspension", "Tubular"],
    summary: {
      en: "Prototype double-wishbone arm with two tubular legs meeting at a single upper joint and flat mounting pads at each lower end.",
      ar: "نموذج أولي لذراع تعليق مزدوج بساقين أنبوبيتين تلتقيان في مفصل علوي واحد مع قواعد تثبيت مسطحة.",
    },
    tools: ["SolidWorks", "Weldments", "Technical Drawings"],
    specs: [
      { label: { en: "Geometry", ar: "الهندسة" }, value: { en: "Two tubular legs, single apex joint", ar: "ساقان أنبوبيتان بمفصل علوي" } },
      { label: { en: "Mounts", ar: "نقاط التثبيت" }, value: { en: "Flat pad at each lower end", ar: "قاعدة مسطحة بكل طرف سفلي" } },
      { label: { en: "Target", ar: "التطبيق" }, value: { en: "HIT Racing Team (FSUK)", ar: "فريق HIT للسباقات (FSUK)" } },
      { label: { en: "Status", ar: "الحالة" }, value: { en: "CAD Prototype", ar: "نموذج CAD أولي" } },
    ],
  },
  {
    slug: "steering-upright",
    title: {
      en: "Upright",
      ar: "حامل محور العجلة (Upright)",
    },
    category: "Steering",
    categoryLabel: { en: "Steering", ar: "التوجيه" },
    thumbnail: "/projects/upright.svg",
    gallery: ["/projects/upright.svg", "/projects/bracket.svg"],
    tags: ["SolidWorks", "Steering", "Machined"],
    summary: {
      en: "Prototype wheel upright body featuring top and bottom suspension pickup bores and an integrated steering side arm.",
      ar: "نموذج أولي لحامل العجلة مزود بفتحات تثبيت علوية وسفلية وذراع توجيه جانبي مدمج.",
    },
    tools: ["SolidWorks", "3D Part Modeling", "GD&T"],
    specs: [
      { label: { en: "Pickups", ar: "نقاط الربط" }, value: { en: "Top & bottom bores", ar: "ثقوب علوية وسفلية" } },
      { label: { en: "Steering", ar: "التوجيه" }, value: { en: "Integrated side arm", ar: "ذراع جانبي مدمج" } },
      { label: { en: "Target", ar: "التطبيق" }, value: { en: "HIT Racing Team (FSUK)", ar: "فريق HIT للسباقات (FSUK)" } },
      { label: { en: "Status", ar: "الحالة" }, value: { en: "CAD Prototype", ar: "نموذج CAD أولي" } },
    ],
  },
  {
    slug: "coilover-damper",
    title: {
      en: "Coilover Damper",
      ar: "ممتص صدمات لولبي (Coilover)",
    },
    category: "Suspension",
    categoryLabel: { en: "Suspension", ar: "التعليق" },
    thumbnail: "/projects/coilover.svg",
    gallery: ["/projects/coilover.svg", "/projects/wishbone.svg"],
    tags: ["SolidWorks", "Assembly", "Suspension"],
    summary: {
      en: "Prototype coilover assembly with a helical spring over the damper body and clevis through-hole mounts at both ends.",
      ar: "تجميعة أولية لممتص صدمات بنابض حلزوني حول جسم المخمد مع وصلات تثبيت مثقوبة في الطرفين.",
    },
    tools: ["SolidWorks", "Assemblies", "Helical Sweep"],
    specs: [
      { label: { en: "Spring", ar: "النابض" }, value: { en: "Coaxial helical coil", ar: "نابض حلزوني محوري" } },
      { label: { en: "Ends", ar: "الأطراف" }, value: { en: "Clevis & through-hole", ar: "وصلة شوكية بثقب نافذ" } },
      { label: { en: "Target", ar: "التطبيق" }, value: { en: "HIT Racing Team (FSUK)", ar: "فريق HIT للسباقات (FSUK)" } },
      { label: { en: "Status", ar: "الحالة" }, value: { en: "CAD Prototype", ar: "نموذج CAD أولي" } },
    ],
  },
  {
    slug: "mounting-bracket",
    title: {
      en: "Bracket",
      ar: "دعامة تثبيت (Bracket)",
    },
    category: "Brackets",
    categoryLabel: { en: "Brackets", ar: "الدعامات" },
    thumbnail: "/projects/bracket.svg",
    gallery: ["/projects/bracket.svg", "/projects/upright.svg"],
    tags: ["SolidWorks", "Brackets", "Sheet/Plate"],
    summary: {
      en: "Prototype flat mounting plate featuring four corner through-holes and one central large clearance bore.",
      ar: "نموذج أولي لصفيحة تثبيت مسطحة بأربعة ثقوب جانبية وثقب مركزي كبير.",
    },
    tools: ["SolidWorks", "2D Drawings", "Hole Wizard"],
    specs: [
      { label: { en: "Profile", ar: "الشكل" }, value: { en: "Flat structural plate", ar: "صفيحة إنشائية مسطحة" } },
      { label: { en: "Pattern", ar: "الثقوب" }, value: { en: "4 through-holes + 1 large bore", ar: "4 ثقوب تثبيت + ثقب كبير" } },
      { label: { en: "Target", ar: "التطبيق" }, value: { en: "Chassis / Sub-assembly", ar: "الشاسيه والتجميعات الفرعية" } },
      { label: { en: "Status", ar: "الحالة" }, value: { en: "CAD Prototype", ar: "نموذج CAD أولي" } },
    ],
  },
  {
    slug: "suspension-link",
    title: {
      en: "Suspension Link",
      ar: "وصلة تعليق (Suspension Link)",
    },
    category: "Suspension",
    categoryLabel: { en: "Suspension", ar: "التعليق" },
    thumbnail: "/projects/link.svg",
    gallery: ["/projects/link.svg", "/projects/coilover.svg"],
    tags: ["SolidWorks", "Suspension", "Linkage"],
    summary: {
      en: "Prototype slender linkage rod with spherical rod-end eyes at both ends for pushrod/tie-rod geometry.",
      ar: "نموذج أولي لذراع ربط رفيع مزود بعين تثبيت في كل طرف لهندسة التعليق والتوجيه.",
    },
    tools: ["SolidWorks", "Parametric Modeling"],
    specs: [
      { label: { en: "Body", ar: "الجسم" }, value: { en: "Slender linkage profile", ar: "قضيب ربط نحيف" } },
      { label: { en: "Ends", ar: "الأطراف" }, value: { en: "Eye mount at each end", ar: "حلقة تثبيت بكل طرف" } },
      { label: { en: "Target", ar: "التطبيق" }, value: { en: "HIT Racing Team (FSUK)", ar: "فريق HIT للسباقات (FSUK)" } },
      { label: { en: "Status", ar: "الحالة" }, value: { en: "CAD Prototype", ar: "نموذج CAD أولي" } },
    ],
  },
];

export const MOCK_TOOLS: ToolItem[] = [
  {
    id: "solidworks",
    name: "SolidWorks",
    category: { en: "3D CAD & Assemblies", ar: "تصميم ثلاثي الأبعاد وتجميع" },
    level: { en: "Primary", ar: "أساسي" },
    percentage: 90,
    iconKey: "solidworks",
  },
  {
    id: "solidworks-vba",
    name: "SolidWorks VBA",
    category: { en: "Design Automation", ar: "أتمتة التصميم" },
    level: { en: "Intermediate", ar: "متوسط" },
    percentage: 70,
    iconKey: "vba",
  },
  {
    id: "autocad",
    name: "AutoCAD",
    category: { en: "2D Drafting", ar: "رسم هندسي ثنائي الأبعاد" },
    level: { en: "Intermediate", ar: "متوسط" },
    percentage: 75,
    iconKey: "autocad",
  },
  {
    id: "matlab",
    name: "MATLAB",
    category: { en: "Engineering Math", ar: "تحليل وحسابات هندسية" },
    level: { en: "Foundational", ar: "أساسيات" },
    percentage: 60,
    iconKey: "matlab",
  },
  {
    id: "arduino",
    name: "Arduino",
    category: { en: "Autotronics & Sensors", ar: "أوتوترونكس وحساسات" },
    level: { en: "Foundational", ar: "أساسيات" },
    percentage: 65,
    iconKey: "arduino",
  },
];
