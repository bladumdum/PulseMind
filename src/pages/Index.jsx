import Hero from "../features/dashboard/Hero";
import MetricCard from "../features/dashboard/MetricCard";
import TrackerForm from "../features/dashboard/TrackerForm";
import MoodTracker from "../features/mental-health/MoodTracker";

function DashboardPage() {
  return (
    <div className="flex flex-col gap-4">
      <section>
        <Hero />
      </section>
      <main>
        <MetricCard />
      </main>
    </div>
  );
}

export default DashboardPage;
