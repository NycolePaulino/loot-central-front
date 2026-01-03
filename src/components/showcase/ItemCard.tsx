import { ReactNode } from "react";

interface ItemCardProps {
  icon: ReactNode;
  title: string;
  price: string;
  tag?: string;
}

export function ItemCard({ icon, title, price, tag }: ItemCardProps) {
  return (
    <div className="bg-surface border border-white/10 rounded-2xl p-5">
      <div className="flex justify-between mb-3">
        <div className="h-10 w-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
          {icon}
        </div>
        {tag && (
          <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded">
            {tag}
          </span>
        )}
      </div>

      <h4 className="font-bold text-white">{title}</h4>
      <p className="text-primary text-sm mt-1">{price}</p>
    </div>
  );
}
