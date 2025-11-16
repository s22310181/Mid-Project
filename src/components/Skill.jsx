function Skill({ items }) {
  return (
    <div id="skills" className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold mb-2">Skill</h3>

      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-green-200 text-gray-800 rounded text-sm"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skill;
