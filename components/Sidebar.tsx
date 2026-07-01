"use client";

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
  activeCamping,
  setActiveCamping,
}: {
  campings: Camping[];
  activeCamping: Camping | null;
  setActiveCamping: (c: Camping) => void;
}) {
  return (
    <div className="w-[380px] bg-slate-800 border-l border-slate-700 flex flex-col">

      <div className="p-4 border-b border-slate-700">
        <input
          placeholder="Kemping keresés..."
          className="w-full p-3 rounded bg-slate-700 text-white"
        />
      </div>

      <div className="p-3 overflow-y-auto">
        {campings.map((c) => (
          <CampingCard
            key={c.id}
            camping={c}
            active={activeCamping?.id === c.id}
            onClick={() => setActiveCamping(c)}
          />
        ))}
      </div>
    </div>
  );
}