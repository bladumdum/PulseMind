function TrackerForm() {
  return (
    <form className="flex flex-col items-start">
      <h3 className="text-xl">Cata Aktivitas Hari ini</h3>
      <select name="" id="">
        <option value="Air">Air</option>
        <option value="Langkah">Langkah</option>
        <option value="Tidur">Tidur</option>
      </select>
      <input
        className="[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        type="number"
        placeholder="Contoh: 250 (dalam ml)"
      />
      <button type="submit">Tambah</button>
    </form>
  );
}

export default TrackerForm;
