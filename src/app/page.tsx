import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background-dark flex items-center justify-center px-6">
      <div className="max-w-xl text-center space-y-6 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Loot{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
            Central
          </span>
        </h1>

        <p className="text-gray-400 text-base md:text-lg">
          O marketplace do gamer. Compre, venda e troque itens, contas e
          colecionáveis com segurança.
        </p>

        <div className="flex justify-center gap-4 pt-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg"
          >
            Entrar
            <ArrowRight className="w-5 h-5" />
          </Link>

          <button
            disabled
            className="inline-flex items-center px-6 py-3 rounded-xl border border-border-color text-gray-500 cursor-not-allowed"
          >
            Em breve
          </button>
        </div>

        <p className="text-xs text-gray-600 pt-6 font-mono">
          LOOT CENTRAL • MARKETPLACE GAMER
        </p>
      </div>
    </main>
  );
}
