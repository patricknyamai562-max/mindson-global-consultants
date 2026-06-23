import Image from "next/image";

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Our Team
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mt-4">
            Meet The Experts
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Our multidisciplinary team brings together expertise in
            governance, institutional development, research, training and
            strategic consulting.
          </p>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">

          <div className="relative">
            <Image
              src="/images/team-1.jpg.jpeg"
              alt="Mindson Global Consultants Team"
              width={1400}
              height={900}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="p-10">

            <h3 className="text-3xl font-bold text-slate-900 mb-4">
              Mindson Global Consultants Team
            </h3>

            <p className="text-slate-600 text-lg leading-relaxed">
              Dedicated professionals committed to delivering practical,
              evidence-based and sustainable solutions that strengthen
              institutions, improve governance and drive measurable impact.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-10">

              <div className="bg-slate-50 rounded-2xl p-6">
                <h4 className="font-bold text-3xl text-blue-600">10+</h4>
                <p className="text-slate-600 mt-2">
                  Experienced Consultants
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <h4 className="font-bold text-3xl text-blue-600">50+</h4>
                <p className="text-slate-600 mt-2">
                  Projects Delivered
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <h4 className="font-bold text-3xl text-blue-600">20+</h4>
                <p className="text-slate-600 mt-2">
                  Partner Institutions
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}