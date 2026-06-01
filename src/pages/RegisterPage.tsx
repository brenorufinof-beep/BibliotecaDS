import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus, ArrowRight, Mail, Lock, User as UserIcon } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Primitives";
import { useAuth } from "../providers/SupabaseAuthProvider";
import { useToast } from "../providers/ToastProvider";
import { RegisterInput } from "../lib/schemas";

export function RegisterPage() {
  const { register: signup } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(RegisterInput), defaultValues: { name: "", email: "", password: "", confirm: "" } });

  async function onSubmit(data: { name: string; email: string; password: string; confirm: string }) {
    try {
      setPending(true);
      await signup(data.name, data.email, data.password, data.confirm);
      success("Conta criada com sucesso!");
      navigate("/");
    } catch (err) {
      error(err instanceof Error ? err.message : "Não foi possível criar a conta.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-8 lg:py-16">
      <header className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200 dark:bg-indigo-950 dark:text-indigo-200 dark:ring-indigo-900">
          <UserPlus aria-hidden className="h-3.5 w-3.5" />
          Nova conta
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Crie sua conta</h1>
        <p className="mx-auto mt-3 max-w-lg text-slate-600 dark:text-slate-400">
          Preencha os dados abaixo para começar a usar a BiblioTech. Suas informações são protegidas e nunca
          compartilhadas com terceiros.
        </p>
      </header>
      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2" noValidate>
          <div className="sm:col-span-2">
            <Input label="Nome completo" required leftIcon={<UserIcon aria-hidden className="h-4 w-4" />} placeholder="Seu nome" error={errors.name?.message} {...register("name")} />
          </div>
          <div className="sm:col-span-2">
            <Input label="E-mail" type="email" required leftIcon={<Mail aria-hidden className="h-4 w-4" />} placeholder="voce@exemplo.com" error={errors.email?.message} {...register("email")} />
          </div>
          <Input label="Senha" type="password" required leftIcon={<Lock aria-hidden className="h-4 w-4" />} placeholder="Mínimo 6 caracteres" error={errors.password?.message} {...register("password")} />
          <Input label="Confirmar senha" type="password" required leftIcon={<Lock aria-hidden className="h-4 w-4" />} placeholder="Repita a senha" error={errors.confirm?.message} {...register("confirm")} />
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" className="w-full" loading={pending} rightIcon={<ArrowRight aria-hidden className="h-4 w-4" />}>
              Criar conta
            </Button>
          </div>
          <p className="sm:col-span-2 text-center text-sm text-slate-600 dark:text-slate-400">
            Já tem conta?{" "}
            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
              Entrar
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
}
