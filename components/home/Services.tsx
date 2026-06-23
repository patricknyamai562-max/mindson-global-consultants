import {
    FaChartLine,
    FaUsers,
    FaGraduationCap,
    FaCogs,
    FaSearch,
    FaLanguage,
  } from "react-icons/fa";
  
  export default function Services() {
    const services = [
      {
        icon: <FaChartLine size={24} />,
        title: "Advisory Services",
        desc: "Strategic advisory solution to organizations, institutions and development partners.",
      },
      {
        icon: <FaUsers size={24} />,
        title: "Consultancy Services",
        desc: "Consultancy solutions focused on governance, management and performance improvement.",
      },
      {
        icon: <FaGraduationCap size={24} />,
        title: "Training Services",
        desc: "Capacity building, leadership development and institutional strengthening programs.",
      },
      {
        icon: <FaCogs size={24} />,
        title: "Management Services",
        desc: "Practical management support that improves efficiency and accountability.",
      },
      {
        icon: <FaSearch size={24} />,
        title: "Research & Development",
        desc: "Evidence-based research and strategic development initiatives.",
      },
      {
        icon: <FaLanguage size={24} />,
        title: "Language Training",
        desc: "Specialized language and communication training programs.",
      },
    ];
  
    return (
      <section
  id="services"
  className="py-14 bg-gradient-to-b from-slate-50 to-white"
>
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              What We Do
            </span>
  
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
              Our Services
            </h2>
  
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
            Strengthening institutions through advisory, consultancy,
training and research services.
            </p>
          </div>
  
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  {service.icon}
                </div>
  
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {service.title}
                </h3>
  
                <p className="text-slate-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }