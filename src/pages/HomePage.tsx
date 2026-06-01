import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { ArrowRight, BookOpenText, Sparkles, Users, BookMarked } from "lucide-react";
import { BookCard, BookCardSkeleton } from "../components/books/BookCard";
import { CatalogFilters } from "../components/books/CatalogFilters";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/Primitives";
import { useBooks } from "../hooks/useBooks";
import { useAuth } from "../providers/SupabaseAuthProvider";
import { Link } from "react-router";

export function HomePage() {
  const [params, setParams] = useSearchParams();
  const { user } = useAuth();
  const page = Number(params.get("page") ?? "1") || 1;
  const search = params.get("q") ?? "";
  const genre = params.get("genre") ?? undefined;
  const year = params.get("year") ? Number(params.get("year")) : undefined;
  const available = params.get("available") === "1";
  const [pageSize] = useState(12);

  const { data, isFetching, isLoading, error } = useBooks({
    search,
    genre,
    year,
    available,
    page,
    pageSize,
  });

  const total = data?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / pageSize));

  const skeletons = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);

  return (
    <div className="flex flex-col gap-10">
      {!user && (
        <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-8 text-white shadow-lg sm:p-12 dark:border-slate-800">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" aria-hidden />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-black/10 blur-3xl" aria-hidden />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-widest ring-1 ring-inset ring-white/25">
              <Sparkles aria-hidden className="h-3.5 w-3.5" />
              BiblioTech · v2026
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              A biblioteca digital para leitores de verdade.
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/90 sm:text-lg">
              Explore um acervo selecionado, organize sua lista de leitura, solicite empréstimos virtuais e
              gerencie tudo com transparência — em uma interface rápida, acessível e responsiva.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/register">
                <Button size="lg" variant="secondary" rightIcon={<ArrowRight aria-hidden className="h-5 w-5" />}>
                  Criar conta gratuitamente
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-white/10 text-white hover:bg-white/20 dark:border-white/20"
                >
                  Já tenho conta
                </Button>
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <dt className="text-xs uppercase tracking-widest text-white/80">Acervo</dt>
                <dd className="mt-1 text-2xl font-semibold">+ 1000*</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-white/80">Leitores</dt>
                <dd className="mt-1 text-2xl font-semibold">+ 250</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-widest text-white/80">Empréstimos</dt>
                <dd className="mt-1 text-2xl font-semibold">em tempo real</dd>
              </div>
            </dl>
            <p className="mt-2 text-[11px] text-white/70">*valores ilustrativos para demonstração do acervo.</p>
          </div>
        </section>
      )}

      <section>
        <CatalogFilters total={total} />
      </section>

      <section aria-label="Resultados do catálogo">
        {error ? (
          <EmptyState
            icon={<BookOpenText aria-hidden className="h-6 w-6" />}
            title="Não conseguimos carregar o catálogo."
            description="Verifique sua conexão e tente novamente. Se o problema persistir, contate o suporte."
          />
        ) : isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {skeletons.map((i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        ) : !data || data.items.length === 0 ? (
          <EmptyState
            icon={<BookMarked aria-hidden className="h-6 w-6" />}
            title="Nenhum livro encontrado."
            description="Tente ajustar os filtros ou refinar sua busca por título, autor ou ISBN."
            action={
              <Link to="/">
                <Button size="sm" variant="outline">
                  Ver catálogo completo
                </Button>
              </Link>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {data.items.map((b) => (
                <BookCard key={b.id} book={b} available={b.stock} />
              ))}
            </div>
            {total > pageSize && (
              <nav aria-label="Paginação" className="mt-8 flex flex-wrap items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => {
                    const next = new URLSearchParams(params);
                    next.set("page", String(page - 1));
                    setParams(next);
                  }}
                >
                  Anterior
                </Button>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Página <strong className="text-slate-900 dark:text-slate-100">{page}</strong> de{" "}
                  <strong className="text-slate-900 dark:text-slate-100">{pages}</strong>
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= pages}
                  onClick={() => {
                    const next = new URLSearchParams(params);
                    next.set("page", String(page + 1));
                    setParams(next);
                  }}
                >
                  Próxima
                </Button>
              </nav>
            )}
            {isFetching && (
              <p role="status" className="sr-only">
                Carregando mais resultados…
              </p>
            )}
          </>
        )}
      </section>

      {!user && (
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="mb-3 inline-flex rounded-full bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
              <BookOpenText aria-hidden className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold">Catálogo curado</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Títulos selecionados de ficção, tecnologia, ciência, filosofia e muito mais.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="mb-3 inline-flex rounded-full bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">
              <BookMarked aria-hidden className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold">Empréstimo virtual</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Regras claras, limites por usuário e histórico completo de suas leituras.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="mb-3 inline-flex rounded-full bg-amber-50 p-2 text-amber-600 dark:bg-amber-950 dark:text-amber-300">
              <Users aria-hidden className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-semibold">Administração</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Gerencie acervo, usuários e empréstimos com dashboards claros e operações seguras.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
