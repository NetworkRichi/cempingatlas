type Camping = {
  id: number;
  name: string;
  type: string;
  description: string;
};

export default function CampingCard({
  camping,
  active,
  onClick,
}: {
  camping: Camping;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`
        p-4 mb-3 rounded-lg border cursor-pointer transition
        ${active ? "bg-emerald-500/20 border-emerald-500" : "bg-slate-700 border-slate-600"}
      `}
    >
      <div className="text-xs text-emerald-300 uppercase font-bold">
        {camping.type}
      </div>

      <h3 className="font-bold text-white mt-1">
        {camping.name}
      </h3>

      <p className="text-sm text-slate-300 mt-2">
        {camping.description}
      </p>
    </div>
  );
}