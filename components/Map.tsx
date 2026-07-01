"use client";

import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

type Camping = {
  id: number;
  name: string;
  lat: number;
  lng: number;
};

export default function Map({
  campings,
  activeCamping,
}: {
  campings: Camping[];
  activeCamping: Camping | null;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<mapboxgl.Map | null>(null);

  // MAP INIT
  useEffect(() => {
    if (!mapRef.current) return;

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

    const map = new mapboxgl.Map({
      container: mapRef.current,
      style: "mapbox://styles/mapbox/navigation-night-v1",
      center: [19.5, 47.1],
      zoom: 6.8,
    });

    map.addControl(new mapboxgl.NavigationControl());

    // MARKEREK
    campings.forEach((c) => {
      new mapboxgl.Marker()
        .setLngLat([c.lng, c.lat])
        .addTo(map);
    });

    mapInstance.current = map;

    return () => map.remove();
  }, []);

  // FLYTO HA KATTINTAS VAN
  useEffect(() => {
    if (!mapInstance.current || !activeCamping) return;

    mapInstance.current.flyTo({
      center: [activeCamping.lng, activeCamping.lat],
      zoom: 12,
      speed: 1.2,
    });
  }, [activeCamping]);

  return <div ref={mapRef} className="w-full h-full" />;
}