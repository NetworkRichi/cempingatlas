import CampingCard from "./CampingCard";

type Camping = {
  id: number;
  name: string;
  type: string;
  description: string;
  lat: number;
  lng: number;
};

export default function Sidebar({
  campings,
  activeId,
  setActiveId,
  onSelect,
}: {
  campings: Camping[];
  activeId: number | null;
  setActiveId: (id: number) => void;
  onSelect: (c: Camping) => void;
}) {
  return (
    <div className="w-[380px] bg-slate-800 border-l border-slate-700 flex flex-col">
      
      {/* kereső (később bővítjük) */}
      <div className="p-4 border-b border-slate-700">
        <input
          placeholder="Kemping keresés..."
          className="w-full p-3 rounded bg-slate-700 text-white outline-none"
        />
      </div>

      <div className="p-3 overflow-y-auto">
        {campings.map((c) => (
          <CampingCard
            key={c.id}
            camping={c}
            active={activeId === c.id}
            onClick={() => {
              setActiveId(c.id);
              onSelect(c);
            }}
          />
        ))}
      </div>
    </div>
  );
}