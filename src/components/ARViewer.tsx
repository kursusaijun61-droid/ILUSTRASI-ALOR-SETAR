/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { AlorSetarLandmarks } from "../data";
import { LocationDetail, ARHotspot } from "../types";
import { 
  Camera, 
  Layers, 
  HelpCircle, 
  Info, 
  Navigation, 
  Sparkles, 
  MessageSquare, 
  History, 
  AlertCircle,
  VideoOff
} from "lucide-react";

interface ARViewerProps {
  onAskGuide: (question: string, landmarkId: string, era: "2026" | "2056") => void;
  selectedLandmarkId: string;
  setSelectedLandmarkId: (id: string) => void;
}

export default function ARViewer({ onAskGuide, selectedLandmarkId, setSelectedLandmarkId }: ARViewerProps) {
  const [era, setEra] = useState<"2026" | "2056">("2056");
  const [activeHotspot, setActiveHotspot] = useState<ARHotspot | null>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [blendOpacity, setBlendOpacity] = useState<number>(0.85); // Future overlay opacity
  const [simulatedHUD, setSimulatedHUD] = useState<boolean>(true);
  const [glitchActive, setGlitchActive] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  
  const currentLandmark = AlorSetarLandmarks.find(
    (l) => l.id === selectedLandmarkId
  ) || AlorSetarLandmarks[0];

  // Set default active hotspot to first one when landmark shifts
  useEffect(() => {
    if (currentLandmark && currentLandmark.hotspots.length > 0) {
      setActiveHotspot(currentLandmark.hotspots[0]);
    } else {
      setActiveHotspot(null);
    }
    
    // Add brief cool glitch effect on transition
    setGlitchActive(true);
    const t = setTimeout(() => setGlitchActive(false), 300);
    return () => clearTimeout(t);
  }, [selectedLandmarkId]);

  // Handle active webcam toggle
  const toggleCamera = async () => {
    if (cameraActive) {
      if (cameraStream) {
        cameraStream.getTracks().forEach((track) => track.stop());
      }
      setCameraStream(null);
      setCameraActive(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });
        setCameraStream(stream);
        setCameraActive(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera access failed:", err);
        alert("Gagal mengakses kamera. Pastikan anda memberikan kebenaran kamera atau buka di tab bebas jika dalam bingkai iframe.");
      }
    }
  };

  // Clean-up video stream on unmount
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [cameraStream]);

  // Wire back updated video element on stream activation
  useEffect(() => {
    if (cameraActive && videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraActive, cameraStream]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="ar-viewer">
      {/* Sidebar Controls & Landmark Info */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Landmark Selection */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md" id="landmark-selector">
          <h3 className="font-display text-white text-base font-semibold mb-3 flex items-center gap-2">
            <Navigation className="w-4 h-4 text-cyan-400" />
            Pilih Mercu Tanda Alor Setar
          </h3>
          <div className="space-y-2">
            {AlorSetarLandmarks.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelectedLandmarkId(l.id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 border flex justify-between items-center ${
                  selectedLandmarkId === l.id
                    ? "bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border-cyan-500/80 text-cyan-300"
                    : "bg-slate-900/40 border-slate-800/80 text-gray-400 hover:bg-slate-800/40 hover:text-white"
                }`}
                id={`btn-landmark-${l.id}`}
              >
                <div>
                  <span className="block text-sm font-medium">{l.title}</span>
                  <span className="block text-xs opacity-60 font-sans">{l.area}</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700/50 font-mono">
                  {l.coordinates.lat}° N
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Era Controls */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md" id="simulation-controls">
          <h3 className="font-display text-white text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            Tetapan Era & Simulasi AR
          </h3>
          
          {/* Era Toggle Switch */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 mb-4" id="era-toggle">
            <button
              onClick={() => setEra("2026")}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                era === "2026"
                  ? "bg-slate-800 text-white shadow-md border-b-2 border-teal-500"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              TAHUN 2026 (KINI)
            </button>
            <button
              onClick={() => setEra("2056")}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                era === "2056"
                  ? "bg-cyan-500 text-slate-950 shadow-md font-bold"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              TAHUN 2056 (PINTAR)
            </button>
          </div>

          {/* Opacity slider for blending 2026 and 2056 visual projections */}
          {era === "2056" && (
            <div className="space-y-2 mb-4" id="opacity-blender">
              <div className="flex justify-between items-center text-xs text-gray-400">
                <span>Adun Kamera Fizikal / Reka Bentuk Futuristik</span>
                <span className="font-mono text-cyan-400">{Math.round(blendOpacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={blendOpacity}
                onChange={(e) => setBlendOpacity(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          )}

          {/* Real Device Web camera feed button */}
          <button
            onClick={toggleCamera}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-medium cursor-pointer border transition-all ${
              cameraActive
                ? "bg-red-500/10 border-red-500/50 text-red-400 hover:bg-red-500/20"
                : "bg-slate-950 border-slate-800 text-cyan-400 hover:bg-slate-900"
            }`}
            id="btn-toggle-camera"
          >
            {cameraActive ? (
              <>
                <VideoOff className="w-4 h-4" />
                Matikan Kamera Fizikal
              </>
            ) : (
              <>
                <Camera className="w-4 h-4" />
                Gabungkan Kamera Fizikal (Dual-AR)
              </>
            )}
          </button>
          <p className="text-[10px] text-gray-500 mt-2 text-center">
            {cameraActive 
              ? "Kamera aktif! Adun imej di atas suapan live anda menggunakan pembuat adunan."
              : "Aktifkan kamera peranti anda untuk menindih landmark di persekitaran semasa fizikal anda secara langsung."}
          </p>
        </div>

        {/* Dynamic description info */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md text-left" id="landmark-desc-card">
          <span className="text-[10px] bg-slate-800 text-teal-400 border border-teal-500/20 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider">
            {era === "2056" ? "Unjuran Tahun 2056" : "Keadaan Hari Ini"}
          </span>
          <h2 className="font-display text-white text-xl font-bold mt-2 mb-3">{currentLandmark.title}</h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            {era === "2056" ? currentLandmark.description2056 : currentLandmark.description2026}
          </p>

          <div className="border-t border-slate-800 pt-4">
            <h4 className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5 leading-none">
              <History className="w-3.5 h-3.5 text-orange-400" />
              Seni Bina & Latar Sejarah
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              {currentLandmark.historicalBackgroundContent}
            </p>
          </div>
        </div>

      </div>

      {/* Center Simulated AR Viewport */}
      <div className="lg:col-span-8 flex flex-col space-y-4">
        
        {/* The Viewport Container */}
        <div 
          className={`relative aspect-video rounded-3xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl ${
            glitchActive ? "brightness-125 saturate-150 contrast-125" : ""
          }`}
          id="ar-viewport"
        >
          {/* Real Device Live camera background layer */}
          {cameraActive && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="absolute inset-0 w-full h-full object-cover z-0"
              id="live-webcam-feed"
            />
          )}

          {/* Underlay Image (Present 2026 or fallback background) */}
          <img
            src={currentLandmark.imageUrl2026}
            alt={`${currentLandmark.title} 2026`}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 z-10"
            style={{ opacity: cameraActive ? 0.3 : (era === "2026" ? 1 : 1 - blendOpacity) }}
            referrerPolicy="no-referrer"
          />

          {/* Overlay Image (Future 2056) */}
          {era === "2056" && (
            <img
              src={currentLandmark.imageUrl2056}
              alt={`${currentLandmark.title} 2056`}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 z-20"
              style={{ opacity: blendOpacity }}
              referrerPolicy="no-referrer"
            />
          )}

          {/* Glitch Overlay scanline filter */}
          {simulatedHUD && (
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.5)_90%)] z-30" />
          )}

          {/* Futuristic Overlay HUD lines */}
          {simulatedHUD && (
            <div className="absolute inset-0 pointer-events-none z-30 font-mono text-[10px] p-4 text-emerald-400">
              {/* Top corners metadata */}
              <div className="flex justify-between items-start opacity-75">
                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>ZON UTARA SENSOR REDI: AKTIF</span>
                  </div>
                  <div>SISTEM: KEDAH_AR_HUD_v5.6</div>
                  <div>LAT: {currentLandmark.coordinates.lat} N | LNG: {currentLandmark.coordinates.lng} E</div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-cyan-400 font-bold uppercase tracking-wider">{era === "2056" ? "HOLOGRAFIK HUD 2056" : "KRONOLOGI 2026"}</div>
                  <div>UDARA PERBANDINGAN: 0.04 ppm</div>
                  <div>TENAGA MENARA: VERTIKAL_GEN_II</div>
                </div>
              </div>

              {/* Center crosshair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center opacity-30 select-none">
                <div className="w-16 h-16 rounded-full border border-teal-500 border-dashed" />
                <div className="absolute w-24 h-24 rounded-full border border-teal-500/20" />
                <div className="absolute w-6 h-[1px] bg-teal-500" />
                <div className="absolute h-6 w-[1px] bg-teal-500" />
              </div>

              {/* Bottom metadata */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-75">
                <div>
                  <div>PILIHAN: {currentLandmark.title.toUpperCase()}</div>
                  <div className="text-xs text-cyan-300 font-semibold">{currentLandmark.area}</div>
                </div>
                <div className="text-right font-sans">
                  <div className="text-xs text-orange-400 italic">"Kedah Sejahtera Nikmat Bersama"</div>
                </div>
              </div>
            </div>
          )}

          {/* Floating Interacting Hotspots (only in Year 2056 or if we want to show technologies/facts) */}
          {era === "2056" && currentLandmark.hotspots.map((hotspot) => (
            <button
              key={hotspot.id}
              onClick={() => setActiveHotspot(hotspot)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center z-40 transition-transform hover:scale-125 focus:outline-none cursor-pointer ${
                activeHotspot?.id === hotspot.id
                  ? "bg-cyan-400 border-white text-slate-900 shadow-[0_0_15px_rgba(34,211,238,0.8)] scale-110 hotspot-cyan"
                  : "bg-slate-950/80 border-cyan-400 text-cyan-400 hover:bg-cyan-400/20 hotspot-cyan"
              }`}
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
              id={`hotspot-${hotspot.id}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>

        {/* Selected Hotspot Details Pane */}
        {activeHotspot && era === "2056" && (
          <div 
            className="p-5 rounded-2xl border border-cyan-500/30 bg-slate-900/80 backdrop-blur-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left shadow-lg shadow-cyan-500/5"
            id="hotspot-detail-panel"
          >
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded-md">
                  {activeHotspot.category.toUpperCase()} TECH
                </span>
                <h4 className="font-display font-bold text-white text-base leading-none">
                  {activeHotspot.label}
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeHotspot.description}
              </p>
            </div>
            
            <div className="flex gap-2 w-full md:w-auto shrink-0 self-stretch md:self-auto justify-end">
              <button
                onClick={() => onAskGuide(`Terangkan tentang ${activeHotspot.label} di ${currentLandmark.title} untuk pelancongan tahun 2056.`, currentLandmark.id, "2056")}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-cyan-400 hover:bg-cyan-500 text-slate-950 rounded-xl text-xs font-semibold cursor-pointer transition-all w-full md:w-auto"
                id="btn-ask-hotspot-guide"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Tanya Zaki Mengenai Teknology Ini
              </button>
            </div>
          </div>
        )}

        {/* Selected Landmark key facts comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left" id="facts-comparison-grid">
          
          {/* Present 2026 facts list */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5" id="facts-22">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 font-mono">
              <History className="w-3.5 h-3.5 text-gray-400" />
              Fakta & Rekod Warisan Sebenar (2026)
            </h4>
            <ul className="space-y-2">
              {currentLandmark.facts2026.map((fact, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-slate-500 font-semibold font-mono mt-0.5">0{i+1}.</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Futuristic 2056 facts list */}
          <div className="bg-cyan-950/20 border border-cyan-500/20 rounded-2xl p-5" id="facts-50">
            <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-3 flex items-center gap-1.5 font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              Bayangan Transformasi 2056
            </h4>
            <ul className="space-y-2">
              {currentLandmark.facts2056.map((fact, i) => (
                <li key={i} className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed">
                  <span className="text-cyan-500 font-semibold font-mono mt-0.5">0{i+1}.</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
