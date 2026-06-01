import { Link } from "react-router";
import { BookOpen, CheckCircle2, AlertTriangle } from "lucide-react";
import type { Book } from "../../lib/schemas";
import { Badge, Skeleton } from "../ui/Primitives";

interface Props {
  book: Book;
  available: number;
}

export function BookCard({ book, available }: Props) {
  const inStock = available > 0;
  return (
    <Link
      to={`/books/${book.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
      aria-label={`Ver detalhes de ${book.title}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900">
        {book.cover_url ? (
          <img
            src={book.cover_url}
            alt={`Capa do livro ${book.title}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="grid h-full place-items-center text-slate-400">
            <BookOpen aria-hidden className="h-12 w-12" />
          </div>
        )}
        <div className="absolute left-2 top-2">
          <Badge tone={inStock ? "emerald" : "rose"}>
            {inStock ? <CheckCircle2 aria-hidden className="h-3 w-3" /> : <AlertTriangle aria-hidden className="h-3 w-3" />}
            {inStock ? `${available} disponível` : "Indisponível"}
          </Badge>
        </div>
        <div className="absolute right-2 top-2">
          <Badge tone="indigo">{book.genre}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-300">
          {book.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">{book.author}</p>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{book.year}</span>
          <span>{book.pages} pág.</span>
        </div>
      </div>
    </Link>
  );
}

export function BookCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <Skeleton className="aspect-[3/4] w-full rounded-none" />
      <div className="flex flex-col gap-2 p-4">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-3 w-2/5" />
        <Skeleton className="h-3 w-full" />
      </div>
    </div>
  );
}
