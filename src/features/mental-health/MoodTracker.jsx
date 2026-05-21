import React, { useState } from "react";
import Card from "../../components/Card";
import Button from "../../components/Button";

export default function MoodTracker() {
  // 1. State untuk menyimpan mood yang dipilih dan teks jurnal
  const [selectedMood, setSelectedMood] = useState(null);
  const [journalText, setJournalText] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  // 2. Data master opsi mood beserta properti styling-nya
  const moodOptions = [
    {
      id: "happy",
      emoji: "😊",
      label: "Senang",
      color: "text-amber-500 bg-amber-50 border-amber-200",
    },
    {
      id: "neutral",
      emoji: "😐",
      label: "Biasa Saja",
      color: "text-slate-500 bg-slate-50 border-slate-200",
    },
    {
      id: "sad",
      emoji: "😔",
      label: "Sedih",
      color: "text-blue-500 bg-blue-50 border-blue-200",
    },
    {
      id: "anxious",
      emoji: "😰",
      label: "Cemas",
      color: "text-indigo-500 bg-indigo-50 border-indigo-200",
    },
    {
      id: "angry",
      emoji: "😡",
      label: "Marah",
      color: "text-rose-500 bg-rose-50 border-rose-200",
    },
  ];

  // 3. Fungsi penanganan submit form jurnal
  const handleSaveMood = (e) => {
    e.preventDefault();
    if (!selectedMood)
      return alert(
        "Silakan pilih salah satu emoji suasana hati terlebih dahulu!",
      );

    // Simulasi penyimpanan data (Nanti bisa dikirim ke Backend atau Context)
    const dailyMentalHealthLog = {
      date: new Date().toISOString().split("T")[0],
      mood: selectedMood,
      note: journalText,
    };

    console.log("Data Kesehatan Mental Tersimpan:", dailyMentalHealthLog);

    // Berikan efek umpan balik visual sukses ke user
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <Card className="h-full">
      <Card.Header>
        <div className="flex items-center gap-2">
          <span className="text-xl">🧠</span>
          <h4 className="font-bold text-slate-800">Mental Wellness Tracker</h4>
        </div>
        <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-medium">
          Hari Ini
        </span>
      </Card.Header>

      <Card.Body>
        <form
          onSubmit={handleSaveMood}
          className="flex flex-col h-full justify-between gap-5">
          {/* BAGIAN 1: Pilihan Suasana Hati (Mood Selector) */}
          <div>
            <p className="text-sm font-medium text-slate-600 mb-3">
              Bagaimana kondisi emosionalmu saat ini?
            </p>
            <div className="grid grid-cols-5 gap-2">
              {moodOptions.map((mood) => {
                const isCurrent = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => setSelectedMood(mood.id)}
                    className={`flex flex-col items-center p-3 rounded-2xl border transition-all duration-200 group ${
                      isCurrent
                        ? `${mood.color} ring-2 ring-offset-1 scale-105 font-bold shadow-sm`
                        : "border-slate-100 bg-white hover:bg-slate-50/80 text-slate-400 hover:text-slate-600"
                    }`}>
                    <span
                      className={`text-2xl mb-1 transition-transform group-hover:scale-110 active:scale-95 ${!isCurrent && "grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100"}`}>
                      {mood.emoji}
                    </span>
                    <span className="text-[10px] tracking-tight text-center block sm:hidden md:block">
                      {mood.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* BAGIAN 2: Input Jurnal Curahan Hati */}
          <div className="flex-1 flex flex-col">
            <label
              htmlFor="journal"
              className="text-sm font-medium text-slate-600 mb-2 flex justify-between">
              <span>Tulis catatan refleksi singkat (Opsional)</span>
              <span className="text-xs text-slate-400 font-normal">
                {journalText.length}/200 karakter
              </span>
            </label>
            <textarea
              id="journal"
              rows={3}
              maxLength={200}
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder="Ceritakan sedikit apa yang membuatmu merasakan hal tersebut..."
              className="w-full flex-1 p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0B1468] focus:ring-1 focus:ring-[#0B1468] resize-none transition-all"
            />
          </div>

          {/* BAGIAN 3: Tombol Aksi */}
          <div className="pt-2">
            <Button
              type="submit"
              variant={isSaved ? "health" : "brand"}
              className="w-full transition-all duration-300"
              disabled={!selectedMood}>
              {isSaved
                ? "✓ Log Emosi Berhasil Disimpan"
                : "Simpan Jurnal Mental"}
            </Button>
          </div>
        </form>
      </Card.Body>
    </Card>
  );
}
