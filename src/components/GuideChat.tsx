/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { ChatMessage, LocationDetail } from "../types";
import { AlorSetarLandmarks } from "../data";
import { 
  Send, 
  HelpCircle, 
  Sparkles, 
  User, 
  MessageSquare, 
  RefreshCw, 
  AlertCircle 
} from "lucide-react";

interface GuideChatProps {
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  selectedLandmarkId: string;
  onSendMessageToBackend: (msg: string, landmarkId: string, era: "2026" | "2056") => Promise<string>;
}

export default function GuideChat({ chatHistory, setChatHistory, selectedLandmarkId, onSendMessageToBackend }: GuideChatProps) {
  const [inputText, setInputText] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const landmark = AlorSetarLandmarks.find((l) => l.id === selectedLandmarkId) || AlorSetarLandmarks[0];

  // Auto scroll chat to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isLoading]);

  // Suggested Prompts based on selected landmarks & Kedah culture
  const getSuggestions = () => {
    switch (selectedLandmarkId) {
      case "menara_alor_setar":
        return [
          "Zaki, bagaimanakah fungsi Menara Alor Setar berubah dalam tahun 2056?",
          "Ceritakan sejarah pembinaan asal Menara Alor Setar.",
          "Boleh kongsikan loghat Kedah (Utara) menarik?"
        ];
      case "rumah_merdeka":
        return [
          "Zaki, apakah peranan Rumah Merdeka dalam merancang Kemerdekaan negara?",
          "Bagaimanakah hologram Tunku Abdul Rahman diRumah Merdeka berfungsi di tahun 2056?",
          "Boleh cerita personaliti Tunku Abdul Rahman?"
        ];
      case "masjid_zahir":
        return [
          "Mengapa Masjid Zahir dinamakan antara masjid tercantik dunia?",
          "Apakah keunikan Echo-Pure sonik di Masjid Zahir 2056?",
          "Ceritakan perang pahlawan Kedah-Siam 1821."
        ];
      case "muzium_padi":
        return [
          "Apakah inovasi Agroteknologi Kuantum Kedah di Muzium Padi 2056?",
          "Berapa luas Kedah hasilkan padi untuk negara?",
          "Berikan petua tanam padi secara dalam bangunan."
        ];
      case "pekan_rabu":
        return [
          "Apakah makanan kegemaran yang wajib dicuba dekat Pekan Rabu?",
          "Zaki, ceritakan zaman Tun Dr. Mahathir berniaga pisang goreng di Pekan Rabu.",
          "Bagaimanakah teknologi cermin AR baju melayu Pekan Rabu berfungsi?"
        ];
      default:
        return [
          "Zaki, terangkan keistimewaan Alor Setar 2056.",
          "Apakah mod pengangkutan paling hijau di Kedah masa hadapan?",
          "Boleh ajar saya beberapa ayat loghat utara Kedah?"
        ];
    }
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;
    setErrorText(null);

    // Create user message
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      landmarkId: selectedLandmarkId,
      era: "2056"
    };

    setChatHistory((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      // Call parenting controller's API fetch handler
      const reply = await onSendMessageToBackend(text, selectedLandmarkId, "2056");
      
      const guideMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "guide",
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatHistory((prev) => [...prev, guideMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorText("Aduhai, Zaki gagal merujuk pangkalan data angkasa Kedah. Sila pastikan sambungan pelayan aktif.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputText);
  };

  const handleResetHistory = () => {
    setChatHistory([
      {
        id: "welcome_msg",
        sender: "guide",
        text: "Habaq mai nak sembang apa! Nama kami Zaki, pemandu pelancong siber Alor Setar hang di tahun 2056. Jom kita sembang sempoi fasal sejarah klasik atau teknologi hijau hebat di Kedah Darul Aman na!",
        timestamp: "07:00 AM"
      }
    ]);
    setErrorText(null);
  };

  // Convert markdown-style text into structured HTML preview elements safely
  const renderMessageContent = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Simple custom formatters for common markdown symbols
      let content = line;
      let isHeader = false;
      let isBullet = false;

      // Match Headers
      if (line.startsWith("### ")) {
        content = line.replace("### ", "");
        isHeader = true;
      } else if (line.startsWith("## ")) {
        content = line.replace("## ", "");
        isHeader = true;
      } else if (line.startsWith("# ")) {
        content = line.replace("# ", "");
        isHeader = true;
      }

      // Match Bullet points
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        content = line.trim().substring(2);
        isBullet = true;
      }

      // Simple bold matching: **text** -> strong
      // We will parse with simple regex split
      const parts = content.split(/\*\*([^*]+)\*\*/g);
      const renderedLine = parts.map((part, pIdx) => {
        // odd indices contain bold segments
        if (pIdx % 2 === 1) {
          return <strong key={pIdx} className="text-cyan-300 font-semibold">{part}</strong>;
        }
        return part;
      });

      if (isHeader) {
        return <h4 key={idx} className="font-display font-bold text-white text-sm mt-3 mb-2 uppercase tracking-wide leading-snug">{renderedLine}</h4>;
      }
      if (isBullet) {
        return (
          <div key={idx} className="flex gap-2 items-start pl-3 text-xs leading-relaxed text-slate-300 mb-1.5">
            <span className="text-teal-400 mt-1 shrink-0 font-bold">&#9670;</span>
            <span>{renderedLine}</span>
          </div>
        );
      }
      
      return line.trim() === "" ? (
        <div key={idx} className="h-2" />
      ) : (
        <p key={idx} className="text-xs leading-relaxed mb-2 text-slate-200">{renderedLine}</p>
      );
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-180px)] min-h-[500px]" id="guide-chat">
      
      {/* Left Chat Window Box */}
      <div className="lg:col-span-8 flex flex-col bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-md">
        
        {/* Chat Header banner */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex justify-between items-center text-left">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-cyan-500/15 border border-cyan-500/35 flex items-center justify-center font-display font-black text-cyan-300 text-sm">
                ZK
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-slate-900" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-display text-white text-sm font-semibold">Zaki AI</h4>
                <span className="text-[9px] bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded-md font-mono">2056 GUIDER</span>
              </div>
              <p className="text-[10px] text-gray-500 font-sans">Active &bull; Menguasai Sejarah Kedah & Loghat Utara</p>
            </div>
          </div>
          
          <button
            onClick={handleResetHistory}
            className="p-2 hover:bg-slate-900 rounded-lg text-slate-500 hover:text-white transition-colors cursor-pointer"
            title="Padam sejarah sembang"
            id="btn-chat-reset"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Message Lists body container */}
        <div 
          ref={scrollRef}
          className="flex-1 p-5 overflow-y-auto space-y-4 text-left"
          id="chat-scroller"
        >
          {chatHistory.map((chat) => {
            const isUser = chat.sender === "user";
            return (
              <div
                key={chat.id}
                className={`flex gap-3 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                {/* Avatar graphic node */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border text-[11px] font-semibold font-mono ${
                  isUser 
                    ? "bg-slate-800 border-slate-700 text-slate-300"
                    : "bg-teal-500/20 border-teal-500/50 text-teal-400"
                }`}>
                  {isUser ? <User className="w-3.5 h-3.5" /> : "ZK"}
                </div>
                
                {/* Text speech bubbles */}
                <div className={`space-y-1.5 p-3.5 rounded-2xl ${
                  isUser 
                    ? "bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-cyan-500/20 text-white rounded-tr-none" 
                    : "bg-slate-950/80 border border-slate-900 text-slate-200 rounded-tl-none shadow-lg"
                }`}>
                  {/* Speech Text contents */}
                  <div className="space-y-1">
                    {isUser ? <p className="text-xs leading-relaxed">{chat.text}</p> : renderMessageContent(chat.text)}
                  </div>
                  
                  {/* Timestamp detail line */}
                  <span className="text-[8px] text-slate-600 block text-right font-mono uppercase">
                    {chat.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Loading bubble placeholder */}
          {isLoading && (
            <div className="flex gap-3 max-w-[80%] mr-auto">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 animate-spin shrink-0">
                <RefreshCw className="w-3.5 h-3.5" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-900 rounded-tl-none">
                <span className="text-xs text-gray-400 animate-pulse block">
                  Zaki sedang meneroka arkib quantum Kedah...
                </span>
                <div className="flex gap-1 mt-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-100" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-200" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce delay-300" />
                </div>
              </div>
            </div>
          )}

          {/* Error notifications */}
          {errorText && (
            <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs flex gap-2 items-center">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorText}</span>
            </div>
          )}

        </div>

        {/* Input Text Form footer */}
        <form onSubmit={handleSubmit} className="p-4 bg-slate-950/80 border-t border-slate-800 flex gap-2" id="chat-input-form">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Tanya Zaki mngenai ${landmark.title} atau pelancongan 2056...`}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 text-left font-sans"
            id="chat-text-input"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="px-5 bg-cyan-500 hover:bg-cyan-600 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-bold rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0"
            id="btn-chat-submit"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

      {/* Right Guide Information Column */}
      <div className="lg:col-span-4 h-full flex flex-col space-y-6 text-left">
        
        {/* Selected Landmark context box */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5" id="chat-context-card">
          <span className="text-[9px] font-mono uppercase bg-slate-800 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/10">
            Fokus Perbincangan Semasa
          </span>
          <h4 className="font-display font-semibold text-white text-base mt-2.5 mb-1.5">{landmark.title}</h4>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Zaki mempunyai akses penuh terhadap rekod sejarah Bapa Kemerdekaan, penubuhan menara siber, dan geopolitik Kedah 2056 untuk lokasi ini.
          </p>

          <div className="space-y-1.5" id="suggestions-actions-list">
            <span className="text-[10px] text-gray-500 uppercase font-mono block">CADANGAN SOALAN SEMPOI:</span>
            {getSuggestions().map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="w-full text-left p-2.5 rounded-lg border border-slate-800/80 bg-slate-950/40 hover:bg-slate-900 hover:border-cyan-500/30 text-slate-300 hover:text-white transition-all text-xs flex items-start gap-2 group leading-snug cursor-pointer"
                id={`btn-suggest-${i}`}
              >
                <HelpCircle className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Culture reference panel */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex-1 overflow-y-auto" id="loghat-utara-guide">
          <h4 className="font-display font-medium text-white text-xs uppercase tracking-widest mb-3 flex items-center gap-1.5 font-mono">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Mini Loghat Utara Kedah (2056)
          </h4>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Bila bersembang dengan Zaki, dia mungkin tersasul kosa kata Kedah. Jom pelajari maknanya:
          </p>
          
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-900">
              <span className="font-mono text-cyan-400 block font-bold">Habaq mai &rarr; <span className="text-gray-400 font-sans">Cuba beritahu saya</span></span>
              <p className="text-[11px] text-gray-500 italic mt-0.5">"Habaq mai tang rupa menara tu, Zaki!"</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-900">
              <span className="font-mono text-cyan-400 block font-bold">Tang ni &rarr; <span className="text-gray-400 font-sans">Di stesen sini</span></span>
              <p className="text-[11px] text-gray-500 italic mt-0.5">"Tengok tang ni, ada landasan eVTOL."</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-900">
              <span className="font-mono text-cyan-400 block font-bold">Kona baring &rarr; <span className="text-gray-400 font-sans">Pusing tajam / Sembang kencang</span></span>
              <p className="text-[11px] text-gray-500 italic mt-0.5">"Zaki jangan kona baring sangat, betul ke ada drone?"</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-900">
              <span className="font-mono text-cyan-400 block font-bold">Sempoi &rarr; <span className="text-gray-400 font-sans">Hebat dan tenang</span></span>
              <p className="text-[11px] text-gray-500 italic mt-0.5">"Tiket kembara 2056 ni memang sangat sempoi!"</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
