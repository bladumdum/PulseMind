export default function Button({
  children,
  variant = "brand", // Default ke warna brand Navy Blue
  size = "md",
  className = "",
  ...props
}) {
  // Base style dasar untuk kegunaan umum dan transisi yang halus
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-semibold transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

  // Daftar varian warna (termasuk identitas brand PulseMind #0B1468)
  const variants = {
    // Varian Brand Utama (Navy Blue #0B1468) -> pakai inline hex jika belum didaftarkan di CSS
    brand:
      "bg-[#0B1468] hover:bg-[#070d4a] text-white focus:ring-[#0B1468] shadow-sm shadow-blue-900/10",

    // Varian Sehat/Wellness (Hijau Medis)
    health:
      "bg-emerald-600 hover:bg-emerald-700 text-white focus:ring-emerald-500 shadow-sm shadow-emerald-100",

    // Varian Netral/Sekunder (Abu-abu lembut)
    secondary:
      "bg-slate-100 hover:bg-slate-200 text-slate-700 focus:ring-slate-300",

    // Varian Garis Tepi (Outline)
    outline:
      "border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 focus:ring-slate-200",

    // Varian Bahaya/Batal
    danger: "bg-rose-500 hover:bg-rose-600 text-white focus:ring-rose-400",
  };

  // Ukuran tombol yang presisi
  const sizes = {
    sm: "px-3 py-1.5 text-xs rounded-lg",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base rounded-2xl",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>
      {children}
    </button>
  );
}
