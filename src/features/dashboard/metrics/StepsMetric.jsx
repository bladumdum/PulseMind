import Card from "../../../components/Card";
import Button from "../../../components/Button";

export default function StepsMetric() {
  const stepsCurrent = 8452;
  const stepsTarget = 10000;
  const stepsPercentage = Math.min(
    Math.round((stepsCurrent / stepsTarget) * 100),
    100,
  );

  return (
    <Card>
      <Card.Body>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Langkah Kaki
            </p>
            <h3 className="text-3xl font-extrabold text-[#0B1468] mt-2">
              {stepsCurrent.toLocaleString()}{" "}
              <span className="text-sm font-medium text-slate-400">
                / {stepsTarget.toLocaleString()} langkah
              </span>
            </h3>
          </div>
          {/* Ikon emoji sepatu atau aktivitas */}
          <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl text-xl">
            👟
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-500"
              style={{ width: `${stepsPercentage}%` }}></div>
          </div>
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-slate-400">
              {stepsPercentage}% dari target harian
            </p>
            <p className="text-xs font-semibold text-emerald-600">
              Sisa {(stepsTarget - stepsCurrent).toLocaleString()} lagi
            </p>
          </div>
        </div>
      </Card.Body>
      <Card.Footer>
        <Button variant="outline" size="sm">
          + 500 Langkah
        </Button>
      </Card.Footer>
    </Card>
  );
}
