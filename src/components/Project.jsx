function Project({ items }) {
  return (
    <div
      id="projects"
      className="bg-blue-100 p-4 rounded-lg shadow-md mt-5"
    >
      <h3 className="font-semibold mb-3 text-lg text-blue-800">
        Project
      </h3>

      <div className="space-y-3">
        {items.map((p, idx) => (
          <div
            key={idx}
            className="p-3 rounded-lg bg-white shadow flex gap-4 border border-blue-200"
            style={{ borderLeft: `6px solid ${p.warna}` }}
          >
            {p.image && (
              <img
                src={p.image}
                alt="project"
                className="w-16 h-16 object-cover rounded-md"
              />
            )}

            <div>
              <div className="font-medium text-blue-900">{p.nama}</div>

              <div className="text-base text-gray-600 mb-1">
                {p.deskripsi}
              </div>

              <span
                className="text-xs px-2 py-1 rounded text-white"
                style={{ background: p.warna }}
              >
                {p.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
