import Card from "../../../components/Card";
import Button from "../../../components/Button";

export default function WaterMetric() {
  const waterCurrent = 1800;
  const waterTarget = 2000;
  const waterPercentage = Math.min(
    Math.round((waterCurrent / waterTarget) * 100),
    100,
  );

  return (
    <Card>
      <Card.Body>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Air Minum
            </p>
            <h3 className="text-3xl font-extrabold text-[#0B1468] mt-2">
              1,500{" "}
              <span className="text-sm font-medium text-slate-400">
                / 2,000 ml
              </span>
            </h3>
          </div>
          <span className="p-2.5 bg-blue-50 text-blue-600 rounded-xl text-xl">
            💧
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-500 h-full transition-all duration-500"
              style={{ width: "75%" }}></div>
          </div>
          <p className="text-xs text-slate-400 mt-2">75% dari target harian</p>
        </div>
      </Card.Body>
      <Card.Footer>
        <Button variant="outline" size="sm">
          + 250ml
        </Button>
      </Card.Footer>
    </Card>
  );
}
