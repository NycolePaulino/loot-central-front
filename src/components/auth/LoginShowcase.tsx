import { Swords, Gamepad2, Bot, User, Keyboard, Gem, Trophy, Headphones } from 'lucide-react';

interface ItemCardProps {
  icon: React.ReactNode;
  color: string;
  bg: string;
  title: string;
  price: string;
  tag?: string;
}

export function LoginShowcase() {
  return (
    <div className="hidden lg:flex relative w-1/2 flex-col justify-between bg-background-dark overflow-hidden h-full min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/90 to-primary/20 z-10"></div>
      
      <div className="absolute inset-0 flex justify-center gap-6 p-4 opacity-30 select-none pointer-events-none transform scale-105 z-0">
        
        {/* Coluna Esquerda */}
        <div className="flex flex-col gap-6 animate-scroll-up w-72 shrink-0">
            {/* Bloco 1 */}
            <ItemCard icon={<Swords />} color="text-indigo-400" bg="bg-indigo-500/20" title="Lâmina Sombria" price="450 LC" tag="RARO" />
            <ItemCard icon={<Gamepad2 />} color="text-orange-400" bg="bg-orange-500/20" title="Console Retrô" price="1.200 LC" tag="IMPECÁVEL" />
            <ItemCard icon={<Bot />} color="text-green-400" bg="bg-green-500/20" title="Estatueta Mecha" price="85 LC" tag="-20%" />
            <ItemCard icon={<User />} color="text-purple-400" bg="bg-purple-500/20" title="Conta Paladino" price="300 LC" />
            
            {/* Bloco 2 - repetição p/ preencher a tela */}
            <ItemCard icon={<Swords />} color="text-indigo-400" bg="bg-indigo-500/20" title="Lâmina Sombria" price="450 LC" tag="RARO" />
            <ItemCard icon={<Gamepad2 />} color="text-orange-400" bg="bg-orange-500/20" title="Console Retrô" price="1.200 LC" tag="IMPECÁVEL" />
            <ItemCard icon={<Bot />} color="text-green-400" bg="bg-green-500/20" title="Estatueta Mecha" price="85 LC" tag="-20%" />
            <ItemCard icon={<User />} color="text-purple-400" bg="bg-purple-500/20" title="Conta Paladino" price="300 LC" />

            {/* Bloco 3 */}
            <ItemCard icon={<Swords />} color="text-indigo-400" bg="bg-indigo-500/20" title="Lâmina Sombria" price="450 LC" tag="RARO" />
            <ItemCard icon={<Gamepad2 />} color="text-orange-400" bg="bg-orange-500/20" title="Console Retrô" price="1.200 LC" tag="IMPECÁVEL" />
        </div>

        {/* Coluna Direita  */}
        <div className="flex flex-col gap-6 animate-scroll-down w-72 shrink-0 pt-20">
             {/* Bloco 1 */}
             <ItemCard icon={<Keyboard />} color="text-red-400" bg="bg-red-500/20" title="Teclado Mecânico" price="95 LC" tag="USADO" />
             <ItemCard icon={<Gem />} color="text-blue-400" bg="bg-blue-500/20" title="10k Gemas" price="50 LC" tag="POPULAR" />
             <ItemCard icon={<Trophy />} color="text-yellow-400" bg="bg-yellow-500/20" title="Troféu ESL" price="2.500 LC" />
             <ItemCard icon={<Headphones />} color="text-pink-400" bg="bg-pink-500/20" title="Headset Pro" price="180 LC" tag="NOVO" />
             
             {/* Bloco 2 */}
             <ItemCard icon={<Keyboard />} color="text-red-400" bg="bg-red-500/20" title="Teclado Mecânico" price="95 LC" tag="USADO" />
             <ItemCard icon={<Gem />} color="text-blue-400" bg="bg-blue-500/20" title="10k Gemas" price="50 LC" tag="POPULAR" />
             <ItemCard icon={<Trophy />} color="text-yellow-400" bg="bg-yellow-500/20" title="Troféu ESL" price="2.500 LC" />
             <ItemCard icon={<Headphones />} color="text-pink-400" bg="bg-pink-500/20" title="Headset Pro" price="180 LC" tag="NOVO" />

             {/* Bloco 3 */}
             <ItemCard icon={<Keyboard />} color="text-red-400" bg="bg-red-500/20" title="Teclado Mecânico" price="95 LC" tag="USADO" />
             <ItemCard icon={<Gem />} color="text-blue-400" bg="bg-blue-500/20" title="10k Gemas" price="50 LC" tag="POPULAR" />
        </div>
      </div>

      <div className="relative z-20 p-12 mt-auto pb-20">
        <h2 className="text-5xl font-bold leading-tight mb-6 text-white drop-shadow-lg">
            Desbloqueie seu <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Inventário.</span>
        </h2>
        <p className="text-lg text-gray-300 leading-relaxed max-w-lg mb-8">
            O principal marketplace para gamers. Compre, venda e troque jogos, contas, periféricos e colecionáveis em nossa comunidade segura.
        </p>
        <div className="flex gap-12 border-t border-white/10 pt-8">
            <div><p className="text-3xl font-bold text-white">20K+</p><p className="text-sm text-gray-400 uppercase tracking-wider mt-1">Itens Negociados</p></div>
            <div><p className="text-3xl font-bold text-white">98%</p><p className="text-sm text-gray-400 uppercase tracking-wider mt-1">Confiabilidade</p></div>
        </div>
      </div>
    </div>
  );
}

function ItemCard({ icon, color, bg, title, price, tag }: ItemCardProps) {
    return (
        <div className="bg-surface border border-white/10 rounded-2xl p-5 shadow-xl">
            <div className="flex justify-between items-start mb-3">
                <div className={`h-10 w-10 rounded-lg ${bg} flex items-center justify-center ${color}`}>
                    {icon}
                </div>
                {tag && <span className="bg-white/5 text-xs font-mono py-1 px-2 rounded text-gray-400">{tag}</span>}
            </div>
            <h4 className="font-bold text-lg leading-tight">{title}</h4>
            <p className="text-primary font-mono mt-1 text-sm">{price}</p>
        </div>
    )
}