import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, LogIn, ShieldCheck, Sparkles, Mail, Lock } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Primitives";
import { useAuth } from "../providers/SupabaseAuthProvider";
import { useToast } from "../providers/ToastProvider";
import { AuthCredentials } from "../lib/schemas";

export function LoginPage() {
  const { login, loginAs } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(AuthCredentials),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(data: { email: string; password: string }) {
    try {
      setPending(true);
      await login(data.email, data.password);
      success("Bem-vindo(a) à BiblioTech!");
      navigate("/");
    } catch (err) {
      error(err instanceof Error ? err.message : "Não foi possível efetuar login.");
    } finally {
      setPending(false);
    }
  }

  async function quickLogin(role: "admin" | "user") {
    try {
      setPending(true);
      const u = await loginAs(role);
      success(`Entrou como ${u.name}`);
      navigate(role === "admin" ? "/admin" : "/");
    } catch (err) {
      error(err instanceof Error ? err.message : "Erro ao entrar.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-stretch gap-10 py-8 lg:flex-row lg:items-center lg:py-16">
      <aside className="flex-1">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200 dark:bg-indigo-950 dark:text-indigo-200 dark:ring-indigo-900">
          <Sparkles aria-hidden className="h-3.5 w-3.5" />
          Acesso seguro
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Entre na sua conta</h1>
        <p className="mt-3 max-w-md text-slate-600 dark:text-slate-400">
          Faça login para solicitar empréstimos, acompanhar seu histórico e personalizar sua leitura. Esta é uma
          demonstração: use os botões rápidos para entrar como leitor ou administrador.
        </p>
        <ul className="mt-8 space-y-4 text-sm">
          <li className="flex items-start gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <ShieldCheck aria-hidden className="h-4 w-4" />
            </span>
            <div>
              <strong className="font-semibold">Autenticação robusta</strong>
              <p className="text-slate-600 dark:text-slate-400">Senha com validação, refresh token e políticas RLS no Supabase.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <LogIn aria-hidden className="h-4 w-4" />
            </span>
            <div>
              <strong className="font-semibold">Acesso demo instantâneo</strong>
              <p className="text-slate-600 dark:text-slate-400">Entre como <em>leitor@bibliotech.io</em> ou <em>admin@bibliotech.io</em>.</p>
            </div>
          </li>
        </ul>
      </aside>

      <Card className="flex-1 p-6 sm:p-8">
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
          <input type="hidden" name="_csrf" value="demo" />
          <Input
            label="E-mail"
            type="email"
            autoComplete="email"
            required
            leftIcon={<Mail aria-hidden className="h-4 w-4" />}
            placeholder="voce@exemplo.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Senha"
            type="password"
            autoComplete="current-password"
            required
            leftIcon={<Lock aria-hidden className="h-4 w-4" />}
            placeholder="Mínimo 6 caracteres"
            error={errors.password?.message}
            {...register("password")}
          />
          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <input type="checkbox" className="h-4 w-4 accent-indigo-600" defaultChecked />
              Manter conectado
            </label>
            <Link to="/forgot" className="font-medium text-indigo-600 hover:text-indigo-500">
              Esqueci minha senha
            </Link>
          </div>
          <Button type="submit" size="lg" className="w-full" loading={pending} rightIcon={<ArrowRight aria-hidden className="h-4 w-4" />}>
            Entrar
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-slate-400">
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          ou entre com
          <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="outline" onClick={() => quickLogin("user")} disabled={pending}>
            <Sparkles aria-hidden className="h-4 w-4" />
            Leitor (demo)
          </Button>
          <Button variant="primary" onClick={() => quickLogin("admin")} disabled={pending}>
            <ShieldCheck aria-hidden className="h-4 w-4" />
            Admin (demo)
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Ainda não tem conta?{" "}
          <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
            Criar conta gratuita
          </Link>
        </p>
      </Card>
    </div>
  );
}
