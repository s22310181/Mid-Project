function Navbar() {
  return (
    <div
      className="w-full p-4 text-white shadow mb-6"
      style={{ background: "linear-gradient(135deg, #4f46e5, #22c55e)" }}
    >
      <nav className="max-w-3xl mx-auto flex justify-between text-sm">
        <a href="#profile" className="hover:underline">Home</a>
        <a href="#about" className="hover:underline">About</a>
        <a href="#skills" className="hover:underline">Skill</a>
        <a href="#projects" className="hover:underline">Project</a>
        <a href="#contact" className="hover:underline">Kontak</a>
      </nav>
    </div>
  );
}

export default Navbar;
