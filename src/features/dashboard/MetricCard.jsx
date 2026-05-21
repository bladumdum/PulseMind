import WaterMetric from "./metrics/WaterMetric";
import StepsMetric from "./metrics/StepsMetric";
import SleepMetric from "./metrics/SleepMetric";

function MetricCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="">
        <WaterMetric />
      </div>
      <div className="">
        <StepsMetric />
      </div>
      <div className="">
        <SleepMetric />
      </div>
    </div>
  );
}

export default MetricCard;
