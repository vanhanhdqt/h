import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  DatabaseBackup,
  FolderKanban,
  HelpCircle,
  Menu,
  MessageSquareText,
  Plus,
  X,
} from "lucide-react";
import { BackupView } from "./components/BackupView";
import { DashboardView } from "./components/DashboardView";
import { GuideView } from "./components/GuideView";
import { ProjectDetailModal } from "./components/ProjectDetailModal";
import { ProjectsView } from "./components/ProjectsView";
import { QuickCreateModal } from "./components/QuickCreateModal";
import { RecallView } from "./components/RecallView";
import { ResearchView } from "./components/ResearchView";
import { SopView } from "./components/SopView";
import { STARTER_PROJECTS } from "./data/starterData";
import { AppView, ProjectRecord } from "./types";
import { computePortfolioStats } from "./utils/stats";
import { loadProjects, saveProjects } from "./utils/storage";

const NAV_ITEMS: { id: AppView; label: string; icon: typeof BarChart3 }[] = [
  { id: AppView.DASHBOARD, label: "Tổng quan", icon: BarChart3 },
  { id: AppView.PROJECTS, label: "Danh mục", icon: FolderKanban },
  { id: AppView.RESEARCH, label: "Nghiên cứu", icon: BookOpen },
  { id: AppView.SOP, label: "Quy trình SOP", icon: ClipboardCheck },
  { id: AppView.RECALL, label: "Truy vấn AI", icon: MessageSquareText },
  { id: AppView.BACKUP, label: "Sao lưu", icon: DatabaseBackup },
  { id: AppView.GUIDE, label: "Hướng dẫn", icon: HelpCircle },
];

const VIEW_TITLES: Record<AppView, string> = {
  [AppView.DASHBOARD]: "Tổng quan thống kê",
  [AppView.PROJECTS]: "Danh mục ứng dụng",
  [AppView.RESEARCH]: "Thống kê nghiên cứu",
  [AppView.SOP]: "Quy trình SOP",
  [AppView.RECALL]: "Truy vấn AI",
  [AppView.BACKUP]: "Sao lưu & Xuất dữ liệu",
  [AppView.GUIDE]: "Hướng dẫn sử dụng",
};

export default function App() {
  const [projects, setProjects] = useState<ProjectRecord[]>(() => loadProjects(STARTER_PROJECTS));
  const [activeView, setActiveView] = useState<AppView>(AppView.DASHBOARD);
  const [projectsPreset, setProjectsPreset] = useState<
    "all" | "unconfirmed" | "no_backup" | "no_source" | "needs_review"
  >("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  const stats = useMemo(() => computePortfolioStats(projects), [projects]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.project_id === selectedProjectId) ?? null,
    [projects, selectedProjectId]
  );

  const handleCreateProject = (project: ProjectRecord) => {
    setProjects((prev) => [project, ...prev]);
    setShowCreateModal(false);
    setSelectedProjectId(project.project_id);
  };

  const handleSaveProject = (updated: ProjectRecord) => {
    setProjects((prev) =>
      prev.map((p) => (p.project_id === updated.project_id ? updated : p))
    );
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.project_id !== projectId));
    setSelectedProjectId(null);
  };

  const handleImport = (imported: ProjectRecord[], mode: "merge" | "replace") => {
    if (mode === "replace") {
      setProjects(imported);
      return;
    }
    setProjects((prev) => {
      const map = new Map<string, ProjectRecord>();
      prev.forEach((p) => map.set(p.project_id, p));
      imported.forEach((p) => map.set(p.project_id, p));
      return Array.from(map.values());
    });
  };

  const handleFilterProjects = (
    preset: "all" | "unconfirmed" | "no_backup" | "no_source" | "needs_review"
  ) => {
    setProjectsPreset(preset);
    setActiveView(AppView.PROJECTS);
  };

  const handleNavigate = (view: AppView) => {
    if (view === AppView.PROJECTS) {
      setProjectsPreset("all");
    }
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-white border-r border-[#E2E8F0]">
        <div className="h-16 px-6 flex items-center border-b border-[#E2E8F0]">
          <button
            onClick={() => handleNavigate(AppView.DASHBOARD)}
            className="text-base font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            AIPMCC
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? "bg-[#EFF6FF] text-[#1D4ED8]"
                    : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E2E8F0] text-xs text-[#64748B] space-y-1">
          <div className="font-medium text-[#334155] tabular-nums">
            {stats.total} dự án · {stats.unconfirmedCount} chờ duyệt
          </div>
          <div>Lưu trữ cục bộ (local-first)</div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/35"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-50 w-64 max-w-[80vw] bg-white h-full border-r border-[#E2E8F0] flex flex-col">
            <div className="h-16 px-5 flex items-center justify-between border-b border-[#E2E8F0]">
              <span className="text-base font-bold tracking-tight text-[#0F172A]">AIPMCC</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
                className="p-1.5 text-[#64748B] rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-[#EFF6FF] text-[#1D4ED8]"
                        : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-60 min-w-0">
        {/* Top Bar Contract */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-[#E2E8F0] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu"
              className="lg:hidden p-2 -ml-2 text-[#475569] hover:text-[#0F172A] rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-[#64748B] hidden sm:inline">AIPMCC</span>
              <span className="text-[#CBD5E1] hidden sm:inline">/</span>
              <span className="font-medium text-[#0F172A] truncate">
                {VIEW_TITLES[activeView]}
              </span>
            </div>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Thêm dự án
          </button>
        </header>

        {/* Active View */}
        <main className="flex-1 px-4 sm:px-8 py-6 max-w-[1280px] w-full mx-auto">
          {activeView === AppView.DASHBOARD && (
            <DashboardView
              projects={projects}
              stats={stats}
              onSelectProject={(p) => setSelectedProjectId(p.project_id)}
              onNavigate={handleNavigate}
              onFilterProjects={handleFilterProjects}
            />
          )}

          {activeView === AppView.PROJECTS && (
            <ProjectsView
              key={projectsPreset}
              projects={projects}
              initialPreset={projectsPreset}
              onSelectProject={(p) => setSelectedProjectId(p.project_id)}
              onOpenCreate={() => setShowCreateModal(true)}
            />
          )}

          {activeView === AppView.RESEARCH && (
            <ResearchView
              projects={projects}
              stats={stats}
              onSelectProject={(p) => setSelectedProjectId(p.project_id)}
            />
          )}

          {activeView === AppView.SOP && (
            <SopView
              projects={projects}
              onSelectProject={(p) => setSelectedProjectId(p.project_id)}
            />
          )}

          {activeView === AppView.RECALL && (
            <RecallView projects={projects} stats={stats} />
          )}

          {activeView === AppView.BACKUP && (
            <BackupView
              projects={projects}
              onImport={handleImport}
              onResetStarter={() => setProjects(STARTER_PROJECTS)}
            />
          )}

          {activeView === AppView.GUIDE && (
            <GuideView onNavigate={handleNavigate} />
          )}
        </main>
      </div>

      {/* Modals */}
      {showCreateModal && (
        <QuickCreateModal
          existingProjects={projects}
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateProject}
          onOpenExisting={(existing) => {
            setShowCreateModal(false);
            setSelectedProjectId(existing.project_id);
          }}
        />
      )}

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onSave={handleSaveProject}
          onDelete={handleDeleteProject}
        />
      )}
    </div>
  );
}
