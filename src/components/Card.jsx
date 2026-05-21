export default function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-100 shadow-sm shadow-slate-100/50 overflow-hidden transition-all duration-300 hover:shadow-md hover:shadow-slate-200/40 flex flex-col ${className}`}
      {...props}>
      {children}
    </div>
  );
}

// 2. Sub-Komponen: Header (Untuk Judul, Ikon, atau Aksi)
Card.Header = function CardHeader({ children, className = "" }) {
  return (
    <div
      className={`px-6 py-4 border-b border-slate-50 flex items-center justify-between gap-4 ${className}`}>
      {children}
    </div>
  );
};

// 3. Sub-Komponen: Body (Tempat Konten Utama)
Card.Body = function CardBody({ children, className = "" }) {
  return <div className={`p-6 flex-1 ${className}`}>{children}</div>;
};

// 4. Sub-Komponen: Footer (Untuk Tombol Aksi atau Keterangan Waktu)
Card.Footer = function CardFooter({ children, className = "" }) {
  return (
    <div
      className={`px-6 py-4 bg-slate-50/50 border-t border-slate-50 flex items-center justify-end gap-3 ${className}`}>
      {children}
    </div>
  );
};
