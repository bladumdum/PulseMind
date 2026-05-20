function MetricCard(props) {
  const cardsTitle = ["Air", "Langkah", "Tidur"];
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-3xl">Health Metrics</h3>
      <div className="grid grid-cols-3 gap-2 text-neutral-tertiary">
        {cardsTitle.map((title) => (
          <div
            className="col-span-1 p-2 rounded-sm bg-neutral-inverse-tertiary"
            key={title}>
            <h4>{title}</h4>
            <div className="">
              <strong>1500</strong> / 2000 Liter
            </div>
            <h5 className="text-left ">75%</h5>
            <div className="h-1 rounded-full bg-neutral-tertiary corner">
              <div className="w-3/4 h-1 rounded-full bg-hue-primary corner"></div>
            </div>
            <small>Target 2000</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MetricCard;
