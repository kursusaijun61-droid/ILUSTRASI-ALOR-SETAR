/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { AlorSetarLandmarks, PresetPlanitneraries, TransportOptions } from "../data";
import { FuturisticTransport } from "../types";
import { 
  Calendar, 
  MapPin, 
  Sparkles, 
  Compass, 
  Printer, 
  QrCode, 
  User, 
  Plus, 
  Check, 
  Plane, 
  Train, 
  Footprints,
  Info
} from "lucide-react";

interface ItineraryBuilderProps {
  userEmail?: string;
  onPlanCreated: (planSummary: string) => void;
  onSwitchTab: (tab: "ar" | "itinerary" | "guide") => void;
  setSelectedLandmarkId: (id: string) => void;
}

export default function ItineraryBuilder({ userEmail, onPlanCreated, onSwitchTab, setSelectedLandmarkId }: ItineraryBuilderProps) {
  // Extract default username from email
  const initialName = userEmail ? userEmail.split("@")[0] : "Kembara_Kedah";
  
  const [passengerName, setPassengerName] = useState<string>(initialName);
  const [selectedLandmarks, setSelectedLandmarks] = useState<string[]>(["menara_alor_setar", "rumah_merdeka"]);
  const [selectedTransport, setSelectedTransport] = useState<string>("electric_sky_taxi");
  const [ticketDate, setTicketDate] = useState<string>("2056-06-07");
  const [generatedTicket, setGeneratedTicket] = useState<boolean>(false);
  const [isPrinting, setIsPrinting] = useState<boolean>(false);

  // Toggle checkout landmark
  const toggleLandmark = (id: string) => {
    setSelectedLandmarks((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Load preset itinerary template
  const applyPreset = (presetId: string) => {
    const preset = PresetPlanitneraries.find((p) => p.id === presetId);
    if (preset) {
      setSelectedLandmarks(preset.landmarks);
      // Map mode from string or match
      if (preset.id === "itinerary_heritage") {
        setSelectedTransport("electric_sky_taxi");
      } else {
        setSelectedTransport("autonomous_shuttle");
      }
    }
  };

  // Calculate stats
  const selectedTransportData = TransportOptions.find((t) => t.id === selectedTransport) || TransportOptions[0];
  const totalStops = selectedLandmarks.length;
  
  // Calculate total e-RM price based on stops and transport
  const calculatedCost = () => {
    if (selectedTransport === "autonomous_shuttle") return "e-RM 0.00 (Ditaja)";
    if (selectedTransport === "electric_sky_taxi") return `e-RM ${(totalStops * 12).toFixed(2)}`;
    if (selectedTransport === "maglev_hyperloop") return `e-RM ${(totalStops * 30).toFixed(2)}`;
    return `e-RM ${(totalStops * 1.5).toFixed(2)}`;
  };

  // Trigger ticket production
  const handleGenerateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneratedTicket(true);

    const landmarksNames = selectedLandmarks.map(id => {
      const landmark = AlorSetarLandmarks.find(l => l.id === id);
      return landmark ? landmark.title : id;
    }).join(", ");

    const summary = `Saya telah merancang kembara Alor Setar 2056 bersama Zaki!\n- Nama Pelawat: ${passengerName}\n- Tarikh: ${ticketDate}\n- Destinasi: [${landmarksNames}]\n- Kenderaan: ${selectedTransportData.name}\n- Kos Anggaran: ${calculatedCost()}`;
    
    onPlanCreated(summary);
  };

  // Simulate print/export action
  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      setIsPrinting(false);
      alert("Cyber-Boarding Pass anda telah dieksport ke memori silikon peranti!");
    }, 1200);
  };

  // Move directly to AR screen for location inspect
  const handleInspectLandmark = (landmarkId: string) => {
    setSelectedLandmarkId(landmarkId);
    onSwitchTab("ar");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="itinerary-builder">
      
      {/* Left Input Forms & Filters */}
      <div className="lg:col-span-7 space-y-6 text-left">
        
        {/* Preset Templates Banner */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 backdrop-blur-md" id="itinerary-presets">
          <h3 className="font-display text-white text-base font-semibold mb-3 flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-400" />
            Pilih Pakej Cadangan 2056
          </h3>
          <p className="text-xs text-gray-400 mb-4 leading-relaxed">
            Pilihlah salah satu pakej di bawah untuk mengisi senarai mercu tanda dengan serta-merta, atau bina itinerari tersuai anda sendiri.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PresetPlanitneraries.map((preset) => (
              <div
                key={preset.id}
                onClick={() => applyPreset(preset.id)}
                className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:bg-slate-900/80 hover:border-emerald-500/30 transition-all duration-200 cursor-pointer text-left group"
                id={`preset-${preset.id}`}
              >
                <div className="flex justify-between items-start gap-2 mb-1.5">
                  <h4 className="font-display text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {preset.name}
                  </h4>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
                  {preset.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[10px] bg-slate-900 border border-slate-800 text-teal-400 px-2 py-0.5 rounded-full font-mono">
                    {preset.duration}
                  </span>
                  <span className="text-[10px] bg-slate-900 border border-slate-800 text-cyan-400 px-2 py-0.5 rounded-full font-sans">
                    {preset.transportMode}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Builder Form */}
        <form onSubmit={handleGenerateTicket} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6 backdrop-blur-md" id="custom-builder-form">
          <h3 className="font-display text-white text-base font-semibold border-b border-slate-800 pb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            Reka Pelancongan Angkasa Alor Setar
          </h3>

          {/* Passenger Input Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-mono block">NAMA PELAWAT:</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  required
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  placeholder="Masukkan nama pelawat"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 text-left font-sans"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-mono block">TARIKH KEMBARA (2056):</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="date"
                  required
                  min="2056-01-01"
                  max="2056-12-31"
                  value={ticketDate}
                  onChange={(e) => setTicketDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 text-left font-mono"
                />
              </div>
            </div>
          </div>

          {/* Check Landmarks select stack */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400 font-mono block">
              PILIH STENSI LAWATAN (PILIH MINIMA 1):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AlorSetarLandmarks.map((landmark) => {
                const isSelected = selectedLandmarks.includes(landmark.id);
                return (
                  <div
                    key={landmark.id}
                    onClick={() => toggleLandmark(landmark.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all duration-150 flex items-center justify-between text-left ${
                      isSelected
                        ? "bg-cyan-500/10 border-cyan-500 text-cyan-300"
                        : "bg-slate-950/40 border-slate-800 text-gray-400 hover:border-slate-700 hover:bg-slate-950/80"
                    }`}
                  >
                    <div className="flex-1 pr-2">
                      <span className="block text-xs font-bold text-white leading-tight">
                        {landmark.title}
                      </span>
                      <span className="text-[10px] text-gray-500 block font-sans">
                        {landmark.area}
                      </span>
                    </div>
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                      isSelected ? "bg-cyan-500 border-cyan-500 text-slate-950" : "border-slate-800"
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Future Transportation Choice */}
          <div className="space-y-2">
            <label className="text-xs text-gray-400 font-mono block">PILIH MOD PENGANGKUTAN HIJAU 2056:</label>
            <div className="grid grid-cols-1 gap-2">
              {TransportOptions.map((option) => (
                <label
                  key={option.id}
                  onClick={() => setSelectedTransport(option.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-150 flex items-start gap-3 text-left ${
                    selectedTransport === option.id
                      ? "bg-teal-500/10 border-teal-500 text-teal-300"
                      : "bg-slate-950/40 border-slate-800 text-gray-400 hover:border-slate-700 hover:bg-slate-950/80"
                  }`}
                >
                  <input
                    type="radio"
                    name="transportation"
                    checked={selectedTransport === option.id}
                    onChange={() => setSelectedTransport(option.id)}
                    className="sr-only"
                  />
                  
                  {/* Transportation graphic icon selector */}
                  <div className={`p-2 rounded-lg shrink-0 ${
                    selectedTransport === option.id ? "bg-teal-500/20 text-teal-400" : "bg-slate-900 text-slate-500"
                  }`}>
                    {option.id === "autonomous_shuttle" && <Footprints className="w-4 h-4" />}
                    {option.id === "electric_sky_taxi" && <Plane className="w-4 h-4" />}
                    {option.id === "maglev_hyperloop" && <Train className="w-4 h-4" />}
                    {option.id === "eco_scooter" && <Compass className="w-4 h-4" />}
                  </div>

                  <div className="flex-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white">{option.name}</span>
                      <span className="font-mono text-cyan-400 font-semibold">{option.cost}</span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1 leading-snug">
                      {option.description}
                    </p>
                    <div className="flex gap-3 mt-1.5 text-[10px] text-gray-500">
                      <span>Kelajuan: <b className="text-slate-300">{option.speed}</b></span>
                      <span>Bahan Api: <b className="text-teal-400">{option.carbonEmission} Emmission</b></span>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold rounded-xl text-center cursor-pointer transition-transform hover:scale-[1.01] hover:from-teal-600 hover:to-cyan-600 shadow-md shadow-cyan-500/10"
            id="btn-bill-itinerary"
          >
            Sahkan & Janakan Cyber-Boarding Pass 2056
          </button>
        </form>

      </div>

      {/* Right Cyber Boarding Ticket Screen Output */}
      <div className="lg:col-span-5 flex flex-col justify-start">
        {!generatedTicket ? (
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center min-h-[350px]">
            <QrCode className="w-16 h-16 text-slate-700 stroke-[1.2] mb-4 animate-pulse" />
            <h4 className="font-display font-medium text-slate-400 mb-2">Sedia Menjana Berlepas</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              Lengkapkan borang rekaan kembara di sebelah kiri untuk menghasilkan **Cyber-Boarding Pass** fizikal digital bagi percutian murni anda di Alor Setar 2056.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* The Ticket Itself */}
            <div 
              className="bg-slate-950 border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl relative text-left" 
              id="generated-boarding-pass"
            >
              {/* Virtual Hologram Border Accents */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-400" />
              
              {/* Ticket Head */}
              <div className="p-5 bg-gradient-to-b from-slate-900 to-slate-950 flex justify-between items-center border-b border-slate-900">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-cyan-400 tracking-widest block font-bold">KEDAH DARUL AMAN</span>
                  <h4 className="font-display text-sm font-bold text-white">PORTAL PELEPASAN PELANCONGAN</h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 px-2 py-0.5 rounded-full font-mono font-bold">
                    CYBER-PASS
                  </span>
                </div>
              </div>

              {/* Ticket Body details */}
              <div className="p-6 space-y-5 font-sans relative">
                {/* Decorative background watermark */}
                <div className="absolute right-4 bottom-12 opacity-[0.03] pointer-events-none select-none text-slate-300 font-display font-black text-6xl rotate-12">
                  KEDAH
                </div>

                {/* Main trip info */}
                <div className="grid grid-cols-2 gap-y-4 text-xs border-b border-slate-900/80 pb-4">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">NAMA PENUMPANG</span>
                    <span className="font-bold text-white font-sans text-sm">{passengerName}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">TARIKH BERLEPAS</span>
                    <span className="font-bold text-cyan-300 font-mono text-sm">{ticketDate}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">ASAL PELEPASAN</span>
                    <span className="font-semibold text-slate-300 font-sans">Kuala Lumpur Hub</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">ZON DARATAN</span>
                    <span className="font-semibold text-slate-300 font-sans">Alor Setar, Kedah</span>
                  </div>
                </div>

                {/* Stations Visited list */}
                <div className="space-y-2 border-b border-slate-900/80 pb-4">
                  <span className="text-[9px] font-mono text-slate-500 block uppercase">STESEN VISITOR (LANDMARKS):</span>
                  <div className="space-y-1.5">
                    {selectedLandmarks.map((id) => {
                      const lm = AlorSetarLandmarks.find(l => l.id === id);
                      if (!lm) return null;
                      return (
                        <div 
                          key={id}
                          className="flex items-center justify-between text-xs cursor-pointer group"
                          onClick={() => handleInspectLandmark(id)}
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform" />
                            <span className="text-white group-hover:text-cyan-300 transition-colors font-medium">
                              {lm.title}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-500 group-hover:text-cyan-400 transition-colors">
                            Lihat AR &rarr;
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Transportation choice & Eco emission badge */}
                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">SISTEM KENDERAAN</span>
                    <span className="font-medium text-teal-300">{selectedTransportData.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">ANGGARAN KOS PAS</span>
                    <span className="font-bold text-white text-sm font-mono">{calculatedCost()}</span>
                  </div>
                </div>

                {/* Simulated Barcode at bottom of ticket */}
                <div className="pt-4 flex justify-between items-center border-t border-slate-900 border-dashed">
                  <div className="flex-1 pr-6">
                    {/* Barcode bars */}
                    <div className="h-10 bg-slate-900 border-l border-slate-950 flex items-stretch gap-[1.5px] opacity-80" id="tech-barcode">
                      {Array.from({ length: 38 }).map((_, idx) => {
                        const width = idx % 3 === 0 ? "w-[3px]" : idx % 2 === 0 ? "w-[1px]" : "w-[2px]";
                        const bg = idx % 5 === 2 ? "bg-slate-950" : "bg-cyan-400";
                        return <div key={idx} className={`${width} ${bg}`} />;
                      })}
                    </div>
                    <span className="text-[8px] font-mono text-slate-500 mt-1 block">TICKET ID: AS-2056-KDH-{passengerName.toUpperCase().slice(0, 5)}</span>
                  </div>
                  
                  {/* Dynamic QR code container widget */}
                  <div className="p-2 bg-slate-900/60 border border-slate-800 rounded-lg" id="tech-qrcode">
                    <QrCode className="w-10 h-10 text-cyan-400" />
                  </div>
                </div>

              </div>

              {/* Informative Warning micro tip */}
              <div className="px-5 py-3 bg-cyan-950/20 border-t border-slate-900 text-[10px] text-teal-400 font-medium flex items-center gap-1.5 leading-tight">
                <Check className="w-3.5 h-3.5 shrink-0" />
                Zon Bebas Karbon 100%. Terima kasih kerana menyokong Alor Setar Lestari.
              </div>
            </div>

            {/* Print Action Utility button */}
            <div className="flex gap-3 justify-center">
              <button
                onClick={handlePrint}
                disabled={isPrinting}
                className="flex items-center gap-2 px-5 py-3 border border-slate-800 bg-slate-900/70 hover:bg-slate-900 text-white rounded-xl text-xs font-semibold cursor-pointer shrink-0 disabled:opacity-50"
              >
                <Printer className="w-4 h-4" />
                {isPrinting ? "Mengeksport..." : "Dapatkan Tiket Fizikal / Cetak"}
              </button>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
