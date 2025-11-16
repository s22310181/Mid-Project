import { jsPDF } from "jspdf";
import fotoProfil from "../assets/b2cee58c6063e8b50f597a3b6db7cb83.jpg";

function Profile({ info, skills, projects }) {

  function generatePDF(info, skills, projects) {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Curriculum Vitae", 10, 15);

    doc.setFontSize(14);
    doc.text(`Nama: ${info.nama}`, 10, 30);

    doc.setFontSize(12);
    doc.text("Tentang Saya:", 10, 40);
    doc.text(info.about, 10, 47, { maxWidth: 180 });

    doc.text("Kontak:", 10, 70);
    doc.text(`Email: ${info.contact.email}`, 10, 77);
    doc.text(`WA: ${info.contact.wa}`, 10, 84);

    doc.text("Skills:", 10, 100);
    skills.forEach((s, i) => {
      doc.text(`- ${s}`, 10, 107 + i * 7);
    });

    doc.text("Projects:", 10, 140);
    projects.forEach((p, i) => {
      doc.text(`- ${p.nama}: ${p.deskripsi}`, 10, 147 + i * 7);
    });

    doc.save("Carolina-CV.pdf");
  }

  return (
    <div className="bg-white/20 backdrop-blur-lg p-7 rounded-2xl border border-white/10 shadow-xl flex items-center gap-6">

      <img 
        src={fotoProfil}
        className="w-28 h-28 rounded-full border-4 border-white shadow-xl hover:scale-105 transition"
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-white">{info.nama}</h1>
        <p className="text-gray-200 text-sm">Frontend Developer</p>

        <button 
          onClick={() => generatePDF(info, skills, projects)}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition w-fit"
        >
          Download CV
        </button>
      </div>

    </div>
  );
}

export default Profile;