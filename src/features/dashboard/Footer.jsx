import Card from "../../components/Card";
import Button from "../../components/Button";

export default function Footer() {
  return (
    <Card className=" from-[#0B1468] to-[#1e2993] text-white border-none shadow-lg shadow-blue-900/10">
      <Card.Body className="flex flex-col md:flex-row justify-between items-center gap-6 py-8">
        <div>
          <h2 className="text-2xl font-bold">
            Butuh teman cerita atau tips kesehatan?
          </h2>
          <p className="text-neutral-inverse-tertiary text-sm mt-2 max-w-xl">
            Asisten pintar Gemini AI siap mendengarkan keluh kesahmu, memantau
            tingkat stres, atau memberikan rekomendasi olahraga secara personal
            kapan saja.
          </p>
        </div>
        <Button
          variant="health"
          className="shadow-none shrink-0 px-6 py-3 text-base">
          Mulai Konsultasi AI ✨
        </Button>
      </Card.Body>
    </Card>
  );
}
