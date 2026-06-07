/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ARHotspot {
  id: string;
  label: string;
  description: string;
  x: number; // percentage from left
  y: number; // percentage from top
  category: "technology" | "history" | "community" | "general";
}

export interface LocationDetail {
  id: string;
  title: string;
  area: string;
  description2026: string;
  description2056: string;
  historicalBackgroundContent: string;
  imageUrl2026: string;
  imageUrl2056: string;
  coordinates: {
    lat: string;
    lng: string;
  };
  facts2026: string[];
  facts2056: string[];
  hotspots: ARHotspot[];
}

export interface ItineraryPreset {
  id: string;
  name: string;
  duration: string;
  transportMode: string;
  landmarks: string[];
  description: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "guide";
  text: string;
  timestamp: string;
  landmarkId?: string;
  era?: "2026" | "2056";
}

export type FuturisticTransport = "autonomous_shuttle" | "electric_sky_taxi" | "maglev_hyperloop" | "eco_scooter" | "walking";
