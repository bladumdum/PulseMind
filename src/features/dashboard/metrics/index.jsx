import Card from "../../../components/Card";
import Button from "../../../components/Button";

const calculatePercentage = (current, target) => {
  return Math.min(Math.round((current / target) * 100), 100);
};

const changeBG = (type) => {
  switch (type.toLowerCase()) {
    case "water":
      return "bg-blue-500";

    case "steps":
      return "bg-emerald-500";

    case "sleep":
      return "bg-indigo-500";

    default:
      return "bg-slate-500";
  }
};

export default function MetricCardType({ type, current, target }) {
  const percentage = calculatePercentage(current, target);

  return (
    <Card className="bg-slate-800 border border-slate-700 rounded-3xl">
      <Card.Body>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {type}
            </p>

            <h3 className="text-3xl font-extrabold text-slate-100 mt-2">
              {current}

              <span className="text-sm font-medium text-slate-400">
                {" "}
                / {target}
              </span>
            </h3>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
            <div
              className={`${changeBG(type)} h-full transition-all duration-500 rounded-full`}
              style={{
                width: `${percentage}%`,
              }}
            />
          </div>

          <p className="text-xs text-slate-400 mt-2">
            {percentage}%{" "}
            {["water", "steps"].includes(type)
              ? "dari target harian"
              : "terpenuhi"}
          </p>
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
