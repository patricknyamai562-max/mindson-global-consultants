import {
  Phone,
  Mail,
  MapPin,
  Clock,
  User,
  Building2,
  Briefcase,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-12 bg-slate-50"
    >
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-8">

          <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium">
            Get In Touch
          </span>

          <h2 className="text-3xl font-bold text-slate-900 mt-4">
            Contact Us
          </h2>

          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            For consultancy inquiries, governance support,
            research partnerships, institutional development,
            training and capacity-building services.
          </p>

        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 md:p-8">

          <form className="space-y-5">

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 font-medium text-slate-800">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium text-slate-800">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 font-medium text-slate-800">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="tel"
                    placeholder="+254..."
                    className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium text-slate-800">
                  Organization
                </label>

                <div className="relative">
                  <Building2
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Company / Organization"
                    className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

            </div>

            <div>
              <label className="block mb-2 font-medium text-slate-800">
                Service Required
              </label>

              <div className="relative">
                <Briefcase
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select className="w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3 text-slate-900 outline-none focus:border-blue-500">
                  <option>Select a Service</option>
                  <option>Strategic Consultancy</option>
                  <option>Research & Policy Analysis</option>
                  <option>Governance Advisory</option>
                  <option>Institutional Development</option>
                  <option>Training & Capacity Building</option>
                  <option>Monitoring & Evaluation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block mb-2 font-medium text-slate-800">
                Project Details
              </label>

              <textarea
                rows={3}
                placeholder="Tell us about your project or consultancy needs..."
                className="w-full border border-slate-300 rounded-xl px-5 py-3 text-slate-900 outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <div className="space-y-5">

  <label className="flex items-center gap-3 text-slate-600 text-sm cursor-pointer">
    <input
      type="checkbox"
      className="w-4 h-4 accent-blue-600"
    />
    I agree to be contacted by Mindson Global Consultants regarding this inquiry.
  </label>

  <div className="flex flex-col md:flex-row md:items-center gap-4">

    <button
      type="submit"
      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg"
    >
      Submit Inquiry
    </button>

    <p className="text-slate-500 text-sm">
      We typically respond within one business day.
    </p>

  </div>

</div>
          </form>

        </div>

      </div>
    </section>
  );
}