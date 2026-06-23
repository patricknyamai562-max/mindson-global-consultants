"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ShieldCheck,
  Award,
  Lightbulb,
  Handshake,
  CheckCircle2,
  Scale,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Professionalism",
      desc: "Delivering the highest standards in every engagement.",
    },
    {
      icon: Scale,
      title: "Integrity",
      desc: "Ethical conduct and transparent practices.",
    },
    {
      icon: Award,
      title: "Excellence",
      desc: "Striving for quality in every output and service.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      desc: "Embracing creative and forward-thinking solutions.",
    },
    {
      icon: CheckCircle2,
      title: "Accountability",
      desc: "Owning outcomes and being answerable to stakeholders.",
    },
    {
      icon: Handshake,
      title: "Collaboration",
      desc: "Partnering with clients for shared success.",
    },
  ];

  const expertise = [
    "Governance",
    "Strategic Planning",
    "Capacity Building",
    "Monitoring & Evaluation",
    "Research & Development",
    "Organizational Development",
    "Policy Development",
    "Project Management",
  ];

  return (
    <section
      id="about"
      className="relative py-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden"
    >
      {/* Background Accent */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <motion.div
  className="mt-8"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
<div className="relative mb-10">

{/* Background Text */}
<h2 className="absolute -top-14 left-0 text-7xl md:text-9xl font-extrabold text-slate-100 uppercase pointer-events-none select-none">
  ABOUT US
</h2>

{/* Foreground Content */}
<div className="relative z-10 pt-3">

  <span className="text-blue-600 font-semibold uppercase tracking-[0.3em]">
    About Us
  </span>

  <motion.h2
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className="text-4xl md:text-6xl font-bold text-slate-900 mt-4 leading-tight"
  >
    About Our Company
  </motion.h2>

  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    viewport={{ once: true }}
    className="text-xl text-slate-600 mt-4 max-w-2xl"
  >
    Building Strong Institutions for Sustainable Impact
  </motion.p>

</div>

</div>

<p className="text-lg text-slate-600 leading-relaxed mb-6">
  Mindson Global Consultants helps institutions strengthen
  governance, improve performance, build capacity, and achieve
  sustainable growth through practical and evidence-based solutions.
</p>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-5">

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition">
                <Target className="text-blue-600 mb-4" size={28} />

                <h3 className="font-bold text-slate-900 mb-3">
                  Mission
                </h3>

                <p className="text-sm text-slate-600 leading-7">
  Delivering advisory, consultancy, training and research
  services that improve performance, strengthen capacity
  and support sustainable institutional growth.
</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition">
                <Eye className="text-blue-600 mb-4" size={28} />

                <h3 className="font-bold text-slate-900 mb-3">
                  Vision
                </h3>

                <p className="text-sm text-slate-600 leading-7">
  To be Africa’s trusted consulting partner, recognized
  for strategic insight, institutional excellence and
  lasting impact.
</p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Our Core Values
              </h3>

              <p className="text-slate-600">
                The principles that guide every engagement and
                drive lasting institutional impact.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">

              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <div
                  key={index}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon
                    size={28}
                    className="text-blue-600 mb-3"
                  />
                
                  <h4 className="font-semibold text-slate-900 mb-2">
                    {value.title}
                  </h4>
                
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* Expertise */}
        <motion.div
          className="mt-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center text-2xl font-bold text-slate-900 mb-8">
            Areas of Expertise
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {expertise.map((item, index) => (
              <span
                key={index}
                className="px-5 py-3 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-blue-600 hover:text-white transition"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}