import React, { useState } from "react";
import Hero from "../features/dashboard/Hero";
import MetricCard from "../features/dashboard/MetricCard";
import TrackerForm from "../features/dashboard/TrackerForm";
import Button from "../components/Button";
import Card from "../components/Card";

function DashboardPage() {
  // State simulasi untuk interaktivitas data (Opsional, untuk pengembangan awal)
  const [water, setWater] = useState(1500);

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      {/* 1. SECTION HERO (Ucapan selamat datang & ringkasan) */}
      <section>
        <Hero />
      </section>

      {/* 2. SECTION UTAMA: GRID METRIK KESEHATAN */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Kartu 1: Air Minum */}
        <Card>
          <Card.Body>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Air Minum
                </p>
                <h3 className="text-3xl font-extrabold text-[#0B1468] mt-2">
                  {water}{" "}
                  <span className="text-sm font-medium text-slate-400">
                    / 2,000 ml
                  </span>
                </h3>
              </div>
              <span className="p-2.5 bg-blue-50 text-blue-600 rounded-xl text-xl">
                💧
              </span>
            </div>
            <div className="mt-5">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full transition-all duration-500"
                  style={{
                    width: `${Math.min((water / 2000) * 100, 100)}%`,
                  }}></div>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                {Math.min(Math.round((water / 2000) * 100), 100)}% dari target
                harian
              </p>
            </div>
          </Card.Body>
          <Card.Footer>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setWater((prev) => prev + 250)}>
              + 250ml
            </Button>
          </Card.Footer>
        </Card>

        {/* Kartu 2: Langkah Kaki */}
        <Card>
          <Card.Body>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Langkah Kaki
                </p>
                <h3 className="text-3xl font-extrabold text-[#0B1468] mt-2">
                  8,452{" "}
                  <span className="text-sm font-medium text-slate-400">
                    / 10,000 langkah
                  </span>
                </h3>
              </div>
              <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl text-xl">
                👟
              </span>
            </div>
            <div className="mt-5">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full transition-all duration-500"
                  style={{ width: "84%" }}></div>
              </div>
              <div className="flex justify-between items-center mt-2 text-xs text-slate-400">
                <span>84% Terpenuhi</span>
                <span className="font-semibold text-emerald-600">
                  Sisa 1,548 lagi
                </span>
              </div>
            </div>
          </Card.Body>
          <Card.Footer>
            <Button variant="outline" size="sm">
              + 500 Langkah
            </Button>
          </Card.Footer>
        </Card>

        {/* Kartu 3: Waktu Tidur */}
        <Card>
          <Card.Body>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Waktu Tidur
                </p>
                <h3 className="text-3xl font-extrabold text-[#0B1468] mt-2">
                  7j 15m{" "}
                  <span className="text-sm font-medium text-slate-400">
                    / 8 jam
                  </span>
                </h3>
              </div>
              <span className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl text-xl">
                🌙
              </span>
            </div>
            <div className="mt-5">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-500 h-full transition-all duration-500"
                  style={{ width: "90%" }}></div>
              </div>
              <div className="flex justify-between items-center mt-2 text-xs text-slate-400">
                <span>90% Kualitas Baik</span>
                <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-medium">
                  Nyenyak
                </span>
              </div>
            </div>
          </Card.Body>
          <Card.Footer>
            <Button variant="outline" size="sm">
              Detail Tidur
            </Button>
          </Card.Footer>
        </Card>
      </section>

      {/* 3. SECTION TENGAH: TRACKER FORM & MOOD TRACKER */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form Penginputan Data (Mengambil 2 Kolom) */}
        <div className="md:col-span-2">
          <TrackerForm />
        </div>

        {/* Fitur Kesehatan Mental / Mood Tracker (Mengambil 1 Kolom) */}
        <Card>
          <Card.Header>
            <h4 className="font-bold text-slate-800">Bagaimana perasaanmu?</h4>
            <span className="text-xs bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-medium">
              Hari Ini
            </span>
          </Card.Header>
          <Card.Body className="flex flex-col justify-between">
            <p className="text-sm text-slate-500 mb-6">
              Catat suasana hatimu untuk membantu Gemini menganalisis tingkat
              stres emosionalmu.
            </p>
            <div className="flex gap-4 justify-center text-3xl my-auto">
              <button className="hover:scale-125 transition-transform active:scale-95">
                😊
              </button>
              <button className="hover:scale-125 transition-transform active:scale-95">
                😐
              </button>
              <button className="hover:scale-125 transition-transform active:scale-95">
                😔
              </button>
              <button className="hover:scale-125 transition-transform active:scale-95">
                😰
              </button>
            </div>
          </Card.Body>
        </Card>
      </section>

      {/* 4. SECTION BAWAH: BANNER PROMOSI CHATBOT GEMINI */}
      <section>
        <Card className="bg-gradient-to-br from-[#0B1468] to-[#1e2993] text-white border-none shadow-lg shadow-blue-900/10">
          <Card.Body className="flex flex-col md:flex-row justify-between items-center gap-6 py-8">
            <div>
              <h2 className="text-2xl font-bold">
                Butuh teman cerita atau tips kesehatan?
              </h2>
              <p className="text-blue-200 text-sm mt-2 max-w-xl">
                Asisten pintar Gemini AI siap mendengarkan keluh kesahmu,
                memantau tingkat stres, atau memberikan rekomendasi olahraga
                secara personal kapan saja.
              </p>
            </div>
            <Button
              variant="health"
              className="shadow-none shrink-0 px-6 py-3 text-base">
              Mulai Konsultasi AI ✨
            </Button>
          </Card.Body>
        </Card>
      </section>
    </div>
  );
}

export default DashboardPage;
