/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import IntroScreen from "./components/IntroScreen";
import ARViewer from "./components/ARViewer";
import ItineraryBuilder from "./components/ItineraryBuilder";
import GuideChat from "./components/GuideChat";
import { ChatMessage } from "./types";
import { AlorSetarLandmarks } from "./data";
import { 
  Sparkles, 
  Compass, 
  Calendar, 
  MessageSquare, 
  Clock, 
  MapPin, 
  HelpCircle,
  Activity
} from "lucide-react";

export default function App() {
  const [tab, setTab] = useState<"intro" | "ar" | "itinerary" | "guide">("intro");
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>("menara_alor_setar");
  const [serverStatus, setServerStatus] = useState<"loading" | "online" | "offline">("loading");
  
  // Chat dialogue session tracker
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "welcome_msg",
      sender: "guide",
      text: "Habaq mai nak sembang apa! Nama kami Zaki, pemandu pelancong siber Alor Setar hang di tahun 2056. Jom kita sembang sempoi fasal sejarah klasik atau teknologi hijau hebat di Kedah Darul Aman na!",
      timestamp: "07:00 AM"
    }
  ]);

  // Test the full-stack server health on mount
  useEffect(() => {
    fetch("/api/health")
      .then((res) => {
        if (res.ok) setServerStatus("online");
        else setServerStatus("offline");
      })
      .catch((err) => {
        console.warn("Backend server not fully ready yet, falling back:", err);
        setServerStatus("offline");
      });
  }, []);

  // Post messages to our secure full-stack backend
  const handleSendMessageToBackend = async (msg: string, landmarkId: string, era: "2026" | "2056"): Promise<string> => {
    try {
      const response = await fetch("/api/tour-guide", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: msg,
          landmarkId: landmarkId,
          era: era,
          // Send last 5 chats context
          chatHistory: chatHistory.slice(-5).map((c) => ({
            sender: c.sender,
            text: c.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Server response was not OK");
      }

      const data = await response.json();
      return data.reply;
    } catch (err) {
      console.error("Backend fetch error, simulation fallback query initiated:", err);
      // Give a highly organic, casual mock reply from Zaki if backend isn't mounted yet
      return getSimulatedZakiReply(msg, landmarkId);
    }
  };

  // Automated smart suggestion click handler
  const handleAskZakiRedirect = (prompt: string, landmarkId: string, era: "2026" | "2056") => {
    // Append the custom prompt as if user sent it
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      landmarkId: landmarkId,
      era: era
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setTab("guide");
    
    // Auto query backend
    handleSendMessageToBackend(prompt, landmarkId, era).then((response) => {
      setChatHistory((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "guide",
          text: response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    });
  };

  // Append new plan summary notes directly to the chat log
  const handlePlanCreatedInChat = (planSummary: string) => {
    // Append user ticket info
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: "Zaki, saya telah menetapkan jadual pelancongan sempoi saya ke Alor Setar 2056! Tengok pas menimba siber saya di sini.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory((prev) => [...prev, userMsg]);

    // Request Zaki to review the itinerary and offer tailored guides
    handleSendMessageToBackend(
      `Sila komen dan beri nasihat pemandu pelancongan untuk itinerari ini:\n${planSummary}`, 
      selectedLandmarkId, 
      "2056"
    ).then((reply) => {
      setChatHistory((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "guide",
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    });

    setTab("guide");
  };

  // Client-side local simulated response fallback generator in Kedah slang
  const getSimulatedZakiReply = async (msg: string, landmarkId: string): Promise<string> => {
    // Artificial 1s delay to feel alive
    await new Promise((r) => setTimeout(r, 1000));
    
    const input = msg.toLowerCase();
    const lName = AlorSetarLandmarks.find(l => l.id === landmarkId)?.title || "Alor Setar";

    if (input.includes("sejarah") || input.includes("asal") || input.includes("mula")) {
      return `### Sejarah Agung Warisan ${lName}\n\nHamboi hang, suka sejarah na! Sukalah kami dengaq. Mengikut rekod lama pihak istana dan muzium,\n\n- **Asal Usul**: Tempat ini dibina hasil perjuangan jati diri masyarakat Kedah bagi memelihara warisan kedaulatan tanah melayu.\n- **Ketinggian Jiwa**: Pahlawan-pahlawan Kedah dari tahun 1821 sudah pun mempertahankan kedaulatan tempat tumpuan berdekatan rantaian sungai ni.\n\nAda apa-apa lagi fasal sejarah klasik yang hang nak kami habaq mai? Sila tanya na, jangan segan-segan!`;
    }
    
    if (input.includes("makanan") || input.includes("makan") || input.includes("bahulu") || input.includes("dodol")) {
      return `### Makan-Makan Sempoi di Alor Setar 2056!\n\nHuhu, sebut fasal makan tang ni terus lapaq perut kami!\n\n1. **Bahulu Klasik Pekan Rabu**: Kegemaran kami sepanjang zaman, garing di luar lembut di dalam, dibakar menggunakan acuan tembaga warisan siber!\n2. **Peknga (Lempeng Kelapa)**: Sedap dicicah kuah kari ikan sembilang hangat sewaktu melawat Gunung Keriang.\n3. **Cendol Pulut**: Terbaik sejukkan tekak selepas bersiar meronda bawah terik matahari Kedah.\n\nHang dah makan ka? Sila singgah di gerai robot autonomi Pekan Rabu na!`;
    }

    if (input.includes("loghat") || input.includes("slang") || input.includes("cakap")) {
      return `### Jom Belajaq Loghat Utara Kedah!\n\nSenang ja nak sembang lagu orang Kedah ni, jom tengok kosa kata sempoi ni:\n\n- **Gerek** = Basikal (Tahun 2056 kitorang pakai Gerek Magnetik!)\n- **Kona baring** = Sembang terlalu kencang / Membelok tajam\n- **Ketabaq** = Tercengang terkejut\n- **Depa** = Mereka\n\nHabaq mai, hang dah fasih ke tang perkataan-perkataan ni? Sembang dengan kami selalu gerenti laju lancar!`;
    }

    return `### Panduan Khas Zaki AI untuk ${lName}\n\nTerima kasih atas soalan hang! Mengenai \`${lName}\` di persekitaran tahun 2056 ini:\n\n* **Peralatan AR**: Sila gunakan butang hotspot di skrin portal AR untuk melihat dengan dekat fungsi sensor siber kami.\n* **Inovasi Bebas Karbon**: Di kawasan ini, 100% elektrik dijana menggunakan tenaga hidrogen hijau murni Kedah seiring dengan perancangan 30 tahun ke hadapan.\n* **Integrasi Kuantum**: Pencerapan cuaca, pengimbasan baju melayu hiasan tradisi, dan memorial pahlawan menggunakan holografi visual nano.\n\nTanya la lagi na! Kami sedia membantu hang sepanjang percutian siber penuh makna ni!`;
  };

  return (
    <div className="min-h-screen bg-[#060a13] text-gray-100 flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-300">
      
      {/* Top Main Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#060a13]/80 border-b border-slate-900 backdrop-blur-md px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Brand App Identity */}
        <div 
          onClick={() => setTab("intro")}
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-header"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 flex items-center justify-center text-slate-950 group-hover:rotate-6 transition-transform shadow-lg shadow-cyan-500/10">
            <Compass className="w-5.5 h-5.5 stroke-[2]" />
          </div>
          <div className="text-left">
            <h1 className="font-display text-white text-base font-bold tracking-tight leading-none">
              ALOR SETAR 2056
            </h1>
            <span className="text-[10px] text-cyan-400 font-mono tracking-widest block mt-1">
              PELANCONGAN MAYA AR
            </span>
          </div>
        </div>

        {/* Global Live Statistics Status strip */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400">
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-900 rounded-full">
            <Clock className="w-3.5 h-3.5 text-teal-400" />
            <span>KEDAH TIME: 2056-06-07 // UTC 07:44</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-900 rounded-full">
            <span className={`w-2 h-2 rounded-full ${serverStatus === "online" ? "bg-green-500" : "bg-cyan-500 animate-pulse"}`} />
            <span className="uppercase text-[9px] tracking-wider">
              {serverStatus === "online" ? "GEMINI AI: PERANTI AKTIF" : "ZAKI: MOD LOKAL"}
            </span>
          </div>
        </div>

      </header>

      {/* Main Layout Screen Content Areas */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col justify-between">
        
        {/* Tab selection Navigation Rail */}
        {tab !== "intro" && (
          <div className="flex bg-slate-950/60 p-1 border border-slate-900 rounded-2xl mb-6 max-w-lg mx-auto w-full" id="navigation-rail">
            
            <button
              onClick={() => setTab("ar")}
              className={`flex-1 py-3 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                tab === "ar"
                  ? "bg-slate-900 border border-slate-800 text-cyan-300 shadow-md font-bold"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span className="hidden sm:inline">Port</span> AR & View
            </button>

            <button
              onClick={() => setTab("itinerary")}
              className={`flex-1 py-3 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                tab === "itinerary"
                  ? "bg-slate-900 border border-slate-800 text-emerald-300 shadow-md font-bold"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Tiket</span> Kembara
            </button>

            <button
              onClick={() => setTab("guide")}
              className={`flex-1 py-3 px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                tab === "guide"
                  ? "bg-slate-900 border border-slate-800 text-teal-300 shadow-md font-bold"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Sembang Zaki
            </button>

          </div>
        )}

        {/* Dynamic Display Rendering */}
        <div className="flex-1">
          {tab === "intro" && (
            <IntroScreen onStart={(targetTab) => setTab(targetTab)} />
          )}

          {tab === "ar" && (
            <ARViewer 
              onAskGuide={handleAskZakiRedirect} 
              selectedLandmarkId={selectedLandmarkId}
              setSelectedLandmarkId={setSelectedLandmarkId}
            />
          )}

          {tab === "itinerary" && (
            <ItineraryBuilder 
              userEmail="kursusaijun61@gmail.com"
              onPlanCreated={handlePlanCreatedInChat}
              onSwitchTab={setTab}
              setSelectedLandmarkId={setSelectedLandmarkId}
            />
          )}

          {tab === "guide" && (
            <GuideChat 
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
              selectedLandmarkId={selectedLandmarkId}
              onSendMessageToBackend={handleSendMessageToBackend}
            />
          )}
        </div>

      </main>

      {/* Footer credits bar */}
      <footer className="py-6 border-t border-slate-950/40 text-center text-[10px] text-slate-600 bg-slate-950/25">
        <p>&copy; 2026 Alor Setar Future AR Tourism App &bull; Built for Kedah Vision 2056 with Gemini intelligence.</p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-widest opacity-60">Sains &bull; Warisan &bull; Lestari</p>
      </footer>

    </div>
  );
}
