"use client";

export default function ContactCTA({
  setShowContact,
}: {
  setShowContact: () => void;
}) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 rounded-3xl p-10 md:p-16 text-center shadow-2xl">

          <span className="inline-block bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 px-5 py-2 rounded-full text-sm font-medium">
            Let's Work Together
          </span>

          <h2 className="text-4xl md:text-6xl font-bold text-white mt-6">
            Ready to Transform Your Institution?
          </h2>

          <p className="text-slate-300 text-lg max-w-3xl mx-auto mt-6 leading-relaxed">
            Partner with Mindson Global Consultants for strategic advisory,
            governance support, research and institutional development
            solutions that deliver sustainable results.
          </p>

          <button
            onClick={setShowContact}
            className="mt-8 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-10 py-4 rounded-xl transition-all duration-300"
          >
            Get Consultation
          </button>

        </div>

      </div>
    </section>
  );
}