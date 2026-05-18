function MetricCard(props) {
  const cardsTitle = ["Air", "Langkah", "Tidur"];
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xl">Health Metric Dashboard</h3>
      <div className="text-neutral-tertiary flex gap-4">
        {cardsTitle.map((title) => (
          <div
            className="bg-neutral-inverse-tertiary py-2 px-4 rounded-sm"
            key={title}>
            <h4>{title}</h4>
            <div className="">
              <strong>1500</strong> / 2000 Liter
            </div>
            <h5 className=" text-left">75%</h5>
            <div className="bg-neutral-tertiary h-1 corner rounded-full">
              <div className=" bg-hue-primary h-1 corner rounded-full w-3/4"></div>
            </div>
            <small>Target 2000</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MetricCard;
