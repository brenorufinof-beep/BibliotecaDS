import { useState } from "react";
import { ShieldCheck, BookText, Users, BookCheck, BarChart3 } from "lucide-react";
import { Badge, PageHeader, EmptyState } from "../components/ui/Primitives";
import { useAuth } from "../providers/SupabaseAuthProvider";
import { MetricsSection } from "../components/admin/MetricsSection";
import { BooksSection } from "../components/admin/BooksSection";
import { UsersSection } from "../components/admin/UsersSection";
import { LoansSection } from "../components/admin/LoansSection";

type TabId = "dashboard" | "books" | "users" | "loans";

const TABS: Array<{ id: TabId; label: string; icon: typeof BarChart3 }> = [
  { id: "dashboard", label: "Métricas", icon: BarChart3 },
  { id: "books", label: "Livros", icon: BookText },
  { id: "users", label: "Usuários", icon: Users },
  { id: "loans", label: "Empréstimos", icon: BookCheck },
];

export function AdminPage() {
  const [tab, setTab] = useState<TabId>("dashboard");
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return (
      <EmptyState
        icon={<ShieldCheck aria-hidden className="h-6 w-6" />}
        title="Acesso restrito"
        description="Esta área é reservada a administradores. Entre com uma conta admin para continuar."
      />
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Painel Administrativo"
        subtitle="Gerencie acervo, usuários e empréstimos da BiblioTech."
        actions={
          <Badge tone="indigo">
            <ShieldCheck aria-hidden className="h-3 w-3" /> Visão admin
          </Badge>
        }
      />

      <div role="tablist" aria-label="Seções administrativas" className="flex flex-wrap gap-2">
        {TABS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={
                "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors " +
                (active
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800 dark:hover:bg-slate-800")
              }
            >
              <Icon aria-hidden className="h-4 w-4" /> {item.label}
            </button>
          );
        })}
      </div>

      {tab === "dashboard" && <MetricsSection />}
      {tab === "books" && <BooksSection />}
      {tab === "users" && <UsersSection />}
      {tab === "loans" && <LoansSection />}
    </div>
  );
}

export type AdminNotif = { success: (m: string) => void; error: (m: string) => void; info: (m: string) => void };

export function fmtDate(d: Date): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(d);
}
