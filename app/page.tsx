"use client";

import { useState } from "react";
import Map from "@/components/Map";
import Sidebar from "@/components/Sidebar";

import campingsData from "@/data/campings.json";

type Camping = {
  id: number;
  name: string;
  type: string;
  description: string;
  lat: number;
  lng: number;
};

export default function Home() {
  const campings = campingsData as Camping[];

  const [activeId, setActiveId] = useState<number | null>(null);
  const [activeCamping, setActiveCamping] = useState<Camping | null>(null);

  return (
    <main className="flex h-screen bg-slate-900">

      <div className="flex-1">
        <Map
          campings={campings}
          activeCamping={activeCamping}
        />
      </div>

      <Sidebar
        campings={campings}
        activeId={activeId}
        setActiveId={setActiveId}
        onSelect={(c) => setActiveCamping(c)}
      />

    </main>
  );
}

