/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Landmark, Compass, Calendar, Sparkles, Sliders } from "lucide-react";

interface IntroScreenProps {
  onStart: (tab: "ar" | "itinerary" | "guide") => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16 text-center" id="intro-screen">
      {/* Decorative Badge */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-300 text-xs font-mono mb-6 backdrop-blur-md">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        Visi Alor Setar 30 Tahun Ke Hadapan
      </div>

      <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
        Selamat Datang ke <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400">
          Alor Setar AR Tourism 2056
        </span>
      </h1>

      <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
        Rasai sendiri evolusi transformasi bandar warisan Kedah 30 tahun ke hadapan (2056). Menerokai tempat bersejarah menerusi simulasi realiti terimbuh (AR), merancang pelancongan masa hadapan, dan bersembang dengan pembantu pintar AI kami.
      </p>

      {/* Main Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left">
        {/* AR Tour Card */}
        <div 
          onClick={() => onStart("ar")}
          className="group cursor-pointer p-6 rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-cyan-500/50 hover:bg-slate-900/90 transition-all duration-300"
          id="card-ar"
        >
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="font-display text-lg font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
            Portal AR & Lawatan Maya
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Peralatan realiti terimbuh interaktif. Bandingkan visual 2026 (sekarang) dengan bayangan futuristik hijau 2056. Sentuh titik hotspot pencerapan digital.
          </p>
        </div>

        {/* Itinerary Planner Card */}
        <div 
          onClick={() => onStart("itinerary")}
          className="group cursor-pointer p-6 rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-emerald-500/50 hover:bg-slate-900/90 transition-all duration-300"
          id="card-itinerary"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="font-display text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors">
            Rangka Itinerari Pintar
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Rancang pelancongan impian 2056 anda sendiri. Pilih mod pengangkutan hijau seperti Kapsul eVTOL, Bas Hidrogen, dan skuter graviti. Eksport Tiket Boarding Pass pintar.
          </p>
        </div>

        {/* AI tour guide Card */}
        <div 
          onClick={() => onStart("guide")}
          className="group cursor-pointer p-6 rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-teal-500/50 hover:bg-slate-900/90 transition-all duration-300"
          id="card-guide"
        >
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400 mb-4 group-hover:scale-110 transition-transform">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-display text-lg font-semibold text-white mb-2 group-hover:text-teal-300 transition-colors">
            AI Tour Guide "Zaki"
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Bersembang secara interaktif dengan Zaki, AI pemandu masa hadapan Kedah. Belajar tentang loghat utara, tradisi lama, dan rancangan pembangunan menara serta bangunan bersejarah.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button 
          onClick={() => onStart("ar")}
          className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-slate-950 font-semibold rounded-xl shadow-lg shadow-cyan-500/20 transition-all cursor-pointer font-sans"
          id="btn-start-simulation"
        >
          Mulakan Kembara AR 2056
        </button>
        <button 
          onClick={() => onStart("itinerary")}
          className="px-8 py-4 border border-slate-800 bg-slate-950 hover:bg-slate-900 text-white font-medium rounded-xl transition-all cursor-pointer"
          id="btn-plan-trip"
        >
          Rancang Pelancongan Masa Depan
        </button>
      </div>

      {/* Historical Note Banner */}
      <div className="mt-16 p-6 rounded-2xl border border-slate-800 bg-slate-950/40 text-left max-w-3xl mx-auto" id="heritage-note">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-orange-500/10 text-orange-400 shrink-0">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display text-white font-semibold mb-1">Nota Khas Warisan Kedah</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Meskipun aplikasi memvisualisasikan Alor Setar 30 tahun yang akan datang (2056) yang kaya dengan teknologi hijau bernilai tinggi, fokus utamanya tetap pada pemuliharaan khazanah jati diri bangsa seperti **Menara Alor Setar** (天文塔) dan **Rumah Merdeka** (mercu kemerdekaan Tanah Melayu) supaya warisan tidak lekang dek panas, tidak lapuk dek hujan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
