export type ProjectStatus = "draft" | "published";

export type ProjectSpecRow = {
  label_en: string;
  label_ar: string;
  value_en: string;
  value_ar: string;
};

export type CategoryRow = {
  id: string;
  slug: string;
  name_en: string;
  name_ar: string;
  sort_order: number;
  created_at: string;
};

export type ProjectRow = {
  id: string;
  slug: string;
  title_en: string;
  title_ar: string;
  summary_en: string;
  summary_ar: string;
  category_id: string | null;
  tags: string[];
  tools: string[];
  specs: ProjectSpecRow[];
  thumbnail_url: string;
  model_url: string | null;
  featured: boolean;
  status: ProjectStatus;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type ProjectImageRow = {
  id: string;
  project_id: string;
  url: string;
  alt_en: string;
  alt_ar: string;
  sort_order: number;
  created_at: string;
};

export type ToolRow = {
  id: string;
  name: string;
  category_en: string;
  category_ar: string;
  icon_url: string;
  level: number;
  level_label: string;
  level_label_ar: string;
  sort_order: number;
  created_at: string;
};

export type MessageRow = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type SiteSettingsRow = {
  id: number;
  owner_name_en: string;
  owner_name_ar: string;
  hero_title_en: string;
  hero_title_ar: string;
  hero_tagline_en: string;
  hero_tagline_ar: string;
  about_en: string;
  about_ar: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  cv_url: string;
  profile_photo_url: string;
  updated_at: string;
};

export type AdminUserRow = {
  user_id: string;
  created_at: string;
};

export type RateLimitRow = {
  id: string;
  ip_hash: string;
  action: string;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      admin_users: {
        Row: AdminUserRow;
        Insert: { user_id: string; created_at?: string };
        Update: { user_id?: string; created_at?: string };
        Relationships: [];
      };
      categories: {
        Row: CategoryRow;
        Insert: Omit<CategoryRow, "id" | "created_at" | "sort_order"> & {
          id?: string;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Omit<CategoryRow, "id" | "created_at">>;
        Relationships: [];
      };
      projects: {
        Row: ProjectRow;
        Insert: Omit<ProjectRow, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Omit<ProjectRow, "id" | "created_at" | "updated_at">>;
        Relationships: [];
      };
      project_images: {
        Row: ProjectImageRow;
        Insert: Omit<ProjectImageRow, "id" | "created_at" | "alt_en" | "alt_ar" | "sort_order"> & {
          id?: string;
          alt_en?: string;
          alt_ar?: string;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Omit<ProjectImageRow, "id" | "created_at">>;
        Relationships: [];
      };
      tools: {
        Row: ToolRow;
        Insert: Omit<ToolRow, "id" | "created_at"> & { id?: string; created_at?: string };
        Update: Partial<Omit<ToolRow, "id" | "created_at">>;
        Relationships: [];
      };
      messages: {
        Row: MessageRow;
        Insert: Omit<MessageRow, "id" | "is_read" | "created_at"> & {
          id?: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: Partial<Omit<MessageRow, "id" | "created_at">>;
        Relationships: [];
      };
      rate_limits: {
        Row: RateLimitRow;
        Insert: { id?: string; ip_hash: string; action?: string; created_at?: string };
        Update: { id?: string; ip_hash?: string; action?: string; created_at?: string };
        Relationships: [];
      };
      site_settings: {
        Row: SiteSettingsRow;
        Insert: Omit<SiteSettingsRow, "id" | "updated_at"> & {
          id?: number;
          updated_at?: string;
        };
        Update: Partial<Omit<SiteSettingsRow, "id" | "updated_at">>;
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
