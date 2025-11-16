function About({ text }) {
  return (
    <div
      id="about"
      className="bg-blue-100 p-4 rounded-lg shadow-md mt-5"
    >
      <h3 className="font-semibold mb-2 text-lg text-blue-800">
        About
      </h3>

      <p className="text-gray-700 text-base leading-relaxed">
        {text}
      </p>
    </div>
  );
}

export default About;
