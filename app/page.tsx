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

  const [activeCamping, setActiveCamping] = useState<Camping | null>(null);

  return (
    <main className="flex h-screen bg-slate-900">

      {/* MAP */}
      <div className="flex-1">
        <Map
          campings={campings}
          activeCamping={activeCamping}
        />
      </div>

      {/* SIDEBAR */}
      <Sidebar
        campings={campings}
        activeCamping={activeCamping}
        setActiveCamping={setActiveCamping}
      />

    </main>
  );
}