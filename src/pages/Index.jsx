import { useState } from "react";
import Hero from "../features/dashboard/Hero";
import MetricCard from "../features/dashboard/MetricCard";
import TrackerForm from "../features/dashboard/TrackerForm";
import MoodTracker from "../features/mental-health/MoodTracker";
import Footer from "../features/dashboard/Footer";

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
      <section>
        <main className="flex flex-col gap-6">
          <MetricCard />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* 3. TrackerForm mengambil 2 dari 3 kolom grid laptop (Lebih Luas) */}
            <div className="md:col-span-2">
              <TrackerForm />
            </div>

            {/* MoodTracker mengambil 1 kolom sisa di sisi kanan */}
            <div className="md:col-span-1">
              <MoodTracker />
            </div>
          </div>
        </main>
      </section>

      {/* 4. SECTION BAWAH: BANNER PROMOSI CHATBOT GEMINI */}
      <section>
        <Footer />
      </section>
    </div>
  );
}

export default DashboardPage;
