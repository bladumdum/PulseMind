function Navbar() {
  return (
    <header className="h-16 bg-hue-primary text-hue-tertiary border-b flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">Gemini Assistant</h2>

      <button className="bg-black text-white px-4 py-2 rounded-xl">
        Profile
      </button>
    </header>
  );
}

export default Navbar;
