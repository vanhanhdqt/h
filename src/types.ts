export enum ProjectStatus {
  IDEA = "IDEA",
  PLANNED = "PLANNED",
  IN_PROGRESS = "IN_PROGRESS",
  TESTING = "TESTING",
  ACTIVE = "ACTIVE",
  PAUSED = "PAUSED",
  NEEDS_REVIEW = "NEEDS_REVIEW",
  ARCHIVED = "ARCHIVED",
  RETIRED = "RETIRED",
}

export enum ProjectCategory {
  DESKTOP = "Desktop",
  WEB = "Web",
  MOBILE = "Mobile",
  AUTOMATION = "Automation",
  API = "API",
  CHATBOT = "Chatbot",
  SCRIPT = "Script",
  UNKNOWN = "UNKNOWN",
}

export enum AiBuilder {
  GEMINI = "Gemini",
  CHATGPT = "ChatGPT",
  CLAUDE = "Claude",
  CURSOR = "Cursor",
  REPLIT = "Replit",
  LOVABLE = "Lovable",
  BOLT = "Bolt",
  UNKNOWN = "UNKNOWN",
}

export enum AppView {
  DASHBOARD = "DASHBOARD",
  PROJECTS = "PROJECTS",
  RESEARCH = "RESEARCH",
  SOP = "SOP",
  RECALL = "RECALL",
  BACKUP = "BACKUP",
  GUIDE = "GUIDE",
}

export interface SessionLog {
  id: string;
  date: string;
  ai_builder: AiBuilder;
  prompt_summary: string;
  changes_summary: string;
  technical_decisions: string;
  remaining_issues: string;
  checklist_completed: {
    status_updated: boolean;
    result_logged: boolean;
    source_url_saved: boolean;
    issues_logged: boolean;
    next_action_set: boolean;
    version_updated: boolean;
    backup_verified: boolean;
    vault_referenced: boolean;
  };
}

export interface VersionEntry {
  id: string;
  version: string;
  date: string;
  summary: string;
  build_status: "PASS" | "FAIL" | "UNKNOWN";
}

export interface ProjectRecord {
  project_id: string;
  project_name: string;
  purpose: string;
  description: string;
  category: ProjectCategory;
  ai_builder: AiBuilder;
  created_at: string;
  last_updated_at: string;
  status: ProjectStatus;
  confirmed: boolean;
  current_version: string;
  source_location: string;
  deployment_url: string;
  preview_url: string;
  hosting_provider: string;
  domain_provider: string;
  database_provider: string;
  auth_method: string;
  vault_reference: string;
  backup_location: string;
  tech_stack: string[];
  known_issues: string;
  next_action: string;
  next_review_at: string;
  monthly_cost_usd: number;
  renewal_date: string;
  conversation_links: string[];
  notes: string;
  sessions: SessionLog[];
  versions: VersionEntry[];
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  [ProjectStatus.IDEA]: "Ý tưởng",
  [ProjectStatus.PLANNED]: "Đã lên kế hoạch",
  [ProjectStatus.IN_PROGRESS]: "Đang xây dựng",
  [ProjectStatus.TESTING]: "Đang kiểm thử",
  [ProjectStatus.ACTIVE]: "Đang hoạt động",
  [ProjectStatus.PAUSED]: "Tạm dừng",
  [ProjectStatus.NEEDS_REVIEW]: "Cần xác minh",
  [ProjectStatus.ARCHIVED]: "Lưu trữ",
  [ProjectStatus.RETIRED]: "Đã ngừng",
};

export const STATUS_COLORS: Record<ProjectStatus, string> = {
  [ProjectStatus.IDEA]: "#64748B",
  [ProjectStatus.PLANNED]: "#475569",
  [ProjectStatus.IN_PROGRESS]: "#2563EB",
  [ProjectStatus.TESTING]: "#0891B2",
  [ProjectStatus.ACTIVE]: "#16A34A",
  [ProjectStatus.PAUSED]: "#94A3B8",
  [ProjectStatus.NEEDS_REVIEW]: "#D97706",
  [ProjectStatus.ARCHIVED]: "#64748B",
  [ProjectStatus.RETIRED]: "#94A3B8",
};
