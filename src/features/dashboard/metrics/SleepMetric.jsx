import Card from "../../../components/Card";
import Button from "../../../components/Button";

export default function SleepMetric() {
  const sleepCurrent = 7.25; // 7 jam 15 menit
  const sleepTarget = 8; // 8 jam target standar tidur sehat
  const sleepPercentage = Math.min(
    Math.round((sleepCurrent / sleepTarget) * 100),
    100,
  );

  return (
    <Card>
      <Card.Body>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Waktu Tidur
            </p>
            {/* Menampilkan format jam dan menit yang lebih manusiawi */}
            <h3 className="text-3xl font-extrabold text-[#0B1468] mt-2">
              7j 15m{" "}
              <span className="text-sm font-medium text-slate-400">
                / {sleepTarget} jam
              </span>
            </h3>
          </div>
          {/* Ikon emoji bulan atau tidur */}
          <span className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl text-xl">
            🌙
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-500 h-full transition-all duration-500"
              style={{ width: `${sleepPercentage}%` }}></div>
          </div>
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-slate-400">
              {sleepPercentage}% Terpenuhi
            </p>
            <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-medium">
              Nyenyak
            </span>
          </div>
        </div>
      </Card.Body>
      <Card.Footer>
        <Button variant="outline" size="sm">
          Edit Waktu
        </Button>
      </Card.Footer>
    </Card>
  );
}

// import MetricCardType from ".";

// export default function StepsMetric() {
//   return <MetricCardType type={"Sleep"} current={7.5} target={8} />;
// }
