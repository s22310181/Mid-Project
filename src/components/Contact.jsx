function Contact({ info }) {
  return (
    <div
      id="contact"
      className="bg-white p-4 rounded-lg shadow-sm mt-5 border-l-4"
      style={{ borderColor: "#22c55e" }}
    >
      <h3 className="font-semibold mb-3">Kontak</h3>

      <p className="text-base mb-1">
        <span className="font-medium">Email:</span> {info.email}
      </p>

      <p className="text-base mb-1">
        <span className="font-medium">WA:</span> {info.wa}
      </p>
    </div>
  );
}

export default Contact;
