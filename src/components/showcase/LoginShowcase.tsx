import { ItemCard } from "./ItemCard";
import { leftItems, rightItems } from "@/data/loginShowcaseItems";

export function LoginShowcase() {
  return (
    <div className="hidden lg:flex w-1/2 bg-background-dark relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 opacity-30 flex gap-6 p-6">
        <div className="flex flex-col gap-6 animate-scroll-up">
          {leftItems.map((item, i) => (
            <ItemCard
              key={i}
              icon={<item.icon />}
              title={item.title}
              price={item.price}
              tag={item.tag}
            />
          ))}
        </div>

        <div className="flex flex-col gap-6 animate-scroll-down pt-20">
          {rightItems.map((item, i) => (
            <ItemCard
              key={i}
              icon={<item.icon />}
              title={item.title}
              price={item.price}
              tag={item.tag}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 p-12 mt-auto">
        <h2 className="text-5xl font-bold text-white">
          Desbloqueie seu{" "}
          <span className="text-primary">Inventário.</span>
        </h2>
        <p className="text-gray-300 mt-6 max-w-lg">
          O principal marketplace para gamers. Compre, venda e troque itens com
          segurança.
        </p>
      </div>
    </div>
  );
}
