import {
  FaBuilding,
  FaSearch,
  FaChalkboardTeacher,
} from "react-icons/fa";

export default function Projects() {
  const expertiseAreas = [
    {
      icon: <FaBuilding size={30} />,
      title: "Governance & Institutional Development",
      desc: "Supporting organizations to strengthen governance structures, policies and institutional effectiveness.",
      impact: "Policy Development • Governance Reviews • Institutional Strengthening",
    },
    {
      icon: <FaSearch size={30} />,
      title: "Research & Development",
      desc: "Conducting evidence-based studies, evaluations and strategic research projects.",
      impact: "Research Studies • Monitoring & Evaluation • Data Analysis",
    },
    {
      icon: <FaChalkboardTeacher size={30} />,
      title: "Training & Capacity Building",
      desc: "Designing and delivering professional development programs across diverse sectors.",
      impact: "Leadership Training • Capacity Building • Skills Development",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-12">

          <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold uppercase tracking-wider text-sm">
  Our Expertise
</span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
            Our Expertise in Action
          </h2>

          <p className="text-slate-600 mt-4 max-w-3xl mx-auto text-lg leading-relaxed">
            Supporting institutions through governance,
            research, capacity building and strategic advisory
            solutions that create measurable and sustainable impact.
          </p>

        </div>

        {/* Expertise Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {expertiseAreas.map((area, index) => (
            <div
            key={index}
            className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 hover:-translate-y-3 hover:shadow-2xl transition-all duration-500 flex flex-col"
          >

<div className="w-18 h-18 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center mb-6 shadow-lg">
  {area.icon}
</div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {area.title}
              </h3>

              <p className="text-slate-600 leading-relaxed mb-5 flex-grow">
  {area.desc}
</p>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-sm text-slate-500 leading-relaxed">
                  {area.impact}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}