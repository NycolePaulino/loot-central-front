"use client";

import { Mail, Lock, Eye, EyeOff, ArrowRight, Gamepad2 } from "lucide-react";
import { InputField } from "@/components/form/InputField";
import { SocialLoginButtons } from "./SocialLoginButtons";
import { useLoginForm } from "@/hooks/useLoginForm";
import { useState } from "react";

export function LoginForm() {
  const { register, handleSubmit, errors, onSubmit, loading } = useLoginForm();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-center items-center bg-background-dark px-6 md:px-16 min-h-screen relative">
      
      <div className="lg:hidden absolute top-0 left-0 w-full p-6 flex items-center gap-3">
        <div className="bg-primary/20 p-2 rounded-lg border border-primary/30">
          <Gamepad2 className="text-primary" />
        </div>
        <span className="text-white font-bold text-lg">Loot Central</span>
      </div>

      <div className="w-full max-w-[440px] space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-white">Bem-vindo de volta</h2>
          <p className="text-gray-400 text-sm mt-2">
            Insira suas credenciais para acessar o marketplace.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <InputField
            label="E-mail"
            type="email"
            placeholder="jogador1@lootcentral.com"
            icon={<Mail className="w-5 h-5 text-gray-400" />}
            error={errors.email?.message}
            {...register("email")}
          />

          <InputField
            label="Senha"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            icon={<Lock className="w-5 h-5 text-gray-400" />}
            error={errors.password?.message}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            }
            {...register("password")}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary py-4 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-primary/90 disabled:opacity-70"
          >
            {loading ? "Entrando..." : "Entrar"}
            {!loading && <ArrowRight className="w-5 h-5" />}
          </button>
        </form>

        <div className="relative">
          <div className="border-t border-border-color" />
          <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-background-dark px-3 text-xs text-gray-500">
            Ou entre com
          </span>
        </div>

        <SocialLoginButtons />

        <p className="text-center text-sm text-gray-400">
          Não tem conta?
          <a className="text-primary ml-1 font-semibold hover:underline">
            Cadastre-se
          </a>
        </p>
      </div>
    </div>
  );
}
