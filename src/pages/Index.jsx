import Hero from "../features/dashboard/Hero";
import MetricCard from "../features/dashboard/MetricCard";
import TrackerForm from "../features/dashboard/TrackerForm";

function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <Hero />
      <MetricCard />
      <TrackerForm />
    </div>
  );
}

export default DashboardPage;
