import { useState } from "react";
import Hero from "../features/dashboard/Hero";
import MetricCard from "../features/dashboard/MetricCard";
import TrackerForm from "../features/dashboard/TrackerForm";
import Button from "../components/Button";
import Card from "../components/Card";
import MoodTracker from "../features/mental-health/MoodTracker";

function DashboardPage() {
  // State simulasi untuk interaktivitas data (Opsional, untuk pengembangan awal)
  const [water, setWater] = useState(1500);

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      {/* 1. SECTION HERO (Ucapan selamat datang & ringkasan) */}
      <Hero />

      {/* 2. SECTION UTAMA: GRID METRIK KESEHATAN */}
      <MetricCard />

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* 3. TrackerForm mengambil 2 dari 3 kolom grid laptop (Lebih Luas) */}
        <div className="md:col-span-2">
          <TrackerForm />
        </div>

        {/* MoodTracker mengambil 1 kolom sisa di sisi kanan */}
        <div className="md:col-span-1">
          <MoodTracker />
        </div>
      </section>

      {/* 4. SECTION BAWAH: BANNER PROMOSI CHATBOT GEMINI */}
      <section>
        <Card className=" from-[#0B1468] to-[#1e2993] text-white border-none shadow-lg shadow-blue-900/10">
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
