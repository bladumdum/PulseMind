import WaterMetric from "./metrics/WaterMetric";
import StepsMetric from "./metrics/StepsMetric";
import SleepMetric from "./metrics/SleepMetric";

function MetricCard() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <WaterMetric />

      <StepsMetric />

      <SleepMetric />
    </section>
  );
}

export default MetricCard;
