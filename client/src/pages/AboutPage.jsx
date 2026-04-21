const AboutPage = () => {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-[28px] shadow-md border border-slate-100 p-8 bg-gradient-to-br from-pastelPink/60 via-pastelBeige to-pastelLavender/70">
        <h1 className="text-3xl font-semibold text-deepPlum mb-2">
          About Giftoria
        </h1>
        <p className="text-slate-700 max-w-2xl">
          Giftoria is a cozy little corner of the internet where we curate
          thoughtful, pastel-perfect gifts for every occasion. From birthdays
          to anniversaries and sweet housewarmings, we believe every moment
          deserves a beautiful surprise.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-deepPlum mb-2">
            Our Mission
          </h2>
          <p className="text-sm text-slate-700">
            To make gifting easy, joyful, and aesthetically pleasing — with
            handpicked items wrapped in soft pastels and lots of love.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-deepPlum mb-2">
            Why Choose Us
          </h2>
          <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
            <li>Curated pastel-inspired products</li>
            <li>Beginner-friendly and transparent experience</li>
            <li>Thoughtful packaging and attention to detail</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-deepPlum mb-2">
            Contact
          </h2>
          <p className="text-sm text-slate-700">
            Email: <span className="font-medium">hello@giftoria.demo</span>
          </p>
          <p className="text-sm text-slate-700">
            Phone: <span className="font-medium">+1 (555) 123-4567</span>
          </p>
          <p className="text-sm text-slate-700 mt-2">
            Address:
            <br />
            <span className="font-medium">
              123 Pastel Lane,
              <br />
              Lavender City, Dreamland
            </span>
          </p>
          <div className="flex gap-3 mt-3 text-xl">
            <span>🌸</span>
            <span>🎀</span>
            <span>🎁</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

