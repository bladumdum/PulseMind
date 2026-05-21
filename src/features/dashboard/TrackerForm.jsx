import { useState } from "react";
import Button from "../../components/Button";
import Card from "../../components/Card";

export default function TrackerForm() {
  // 1. State untuk mengatur tab aktif ('water', 'steps', 'sleep')
  const [activeTab, setActiveTab] = useState("water");

  // 2. State untuk menyimpan nilai input data kesehatan
  const [inputValue, setInputValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 3. Data konfigurasi masing-masing kategori input
  const formConfig = {
    water: {
      title: "Log Air Minum",
      placeholder: "Contoh: 250, 500, 600",
      unit: "ml",
      icon: "💧",
      color: "focus:border-blue-500 focus:ring-blue-500 text-blue-600",
    },
    steps: {
      title: "Log Langkah Kaki",
      placeholder: "Contoh: 3000, 5000, 10000",
      unit: "langkah",
      icon: "👟",
      color: "focus:border-emerald-500 focus:ring-emerald-500 text-emerald-600",
    },
    sleep: {
      title: "Log Waktu Tidur",
      placeholder: "Contoh: 7, 8, 8.5",
      unit: "jam",
      icon: "🌙",
      color: "focus:border-indigo-500 focus:ring-indigo-500 text-indigo-600",
    },
  };

  // 4. Fungsi penanganan submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue || isNaN(inputValue) || Number(inputValue) <= 0) {
      return alert("Silakan masukkan angka yang valid dan lebih besar dari 0!");
    }

    setIsSubmitting(true);

    // Simulasi pengiriman data ke database atau state global
    const submittedData = {
      category: activeTab,
      value: Number(inputValue),
      timestamp: new Date().toISOString(),
    };

    console.log("Data Kesehatan Berhasil Ditambahkan:", submittedData);

    // Reset input setelah sukses simulasi jaringan singkat
    setTimeout(() => {
      setInputValue("");
      setIsSubmitting(false);
      alert(
        `Berhasil menambahkan ${inputValue} ${formConfig[activeTab].unit}!`,
      );
    }, 600);
  };

  return (
    <Card className="h-full">
      <Card.Header>
        <div className="flex items-center gap-2">
          <span className="text-xl">✍️</span>
          <h4 className="font-bold text-slate-800">Update Health Logs</h4>
        </div>

        {/* Tab Navigasi Mini di dalam Header */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {Object.keys(formConfig).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActiveTab(key);
                setInputValue(""); // Reset input saat pindah tab
              }}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                activeTab === key
                  ? "bg-white text-[#0B1468] shadow-sm"
                  : "text-slate-400 hover:text-slate-600"
              }`}>
              {formConfig[key].icon}
            </button>
          ))}
        </div>
      </Card.Header>

      <Card.Body>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col h-full justify-between gap-6">
          {/* Info Kategori yang Sedang Aktif */}
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="text-2xl">{formConfig[activeTab].icon}</span>
              <h5 className="font-bold text-slate-700 text-base">
                {formConfig[activeTab].title}
              </h5>
            </div>
            <p className="text-xs text-slate-400">
              Masukkan pencapaian aktivitas medismu secara berkala hari ini.
            </p>
          </div>

          {/* Kolom Input Utama */}
          <div className="relative">
            <input
              type="number"
              step="any"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={formConfig[activeTab].placeholder}
              className={`w-full pr-16 pl-4 py-3.5 bg-slate-50 border border-slate-100 rounded-xl text-sm font-semibold text-slate-700 placeholder-slate-400 transition-all focus:outline-none focus:bg-white focus:ring-1 ${formConfig[activeTab].color}`}
            />
            {/* Tanda Satuan Dinamis di Pojok Kanan Input */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
              <span className="text-sm font-bold text-slate-400">
                {formConfig[activeTab].unit}
              </span>
            </div>
          </div>

          {/* Tombol Simpan */}
          <div>
            <Button
              type="submit"
              variant="brand"
              className="w-full py-3"
              disabled={isSubmitting || !inputValue}>
              {isSubmitting
                ? "Menyimpan..."
                : `Simpan Data ${formConfig[activeTab].title.split(" ")[1]}`}
            </Button>
          </div>
        </form>
      </Card.Body>
    </Card>
  );
}
