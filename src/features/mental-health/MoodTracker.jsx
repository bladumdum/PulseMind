function MoodTracker() {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-3xl">Mood Tracker</h3>
      <div className="px-4 py-2 rounded-sm bg-neutral-inverse-tertiary">
        <p className="text-xl">How are you feeling?</p>
        <p>[ 😊 ][ 😐 ][ 😔 ]</p>
      </div>
    </div>
  );
}

export default MoodTracker;
