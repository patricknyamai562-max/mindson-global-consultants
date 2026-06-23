
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from "lucide-react";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export default function Footer({
  closeContact,
}: {
  closeContact: () => void;
}) {
  return (
    <footer className="bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Company Info */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-2xl shadow-lg">
                MGC
              </div>

              <div>
                <h3 className="font-bold text-2xl leading-tight">
                  Mindson Global
                  <br />
                  Consultants
                </h3>

                <p className="text-sm text-slate-400">
                  Strategic Insight. Institutional Excellence.
                </p>
              </div>
            </div>

            <p className="text-slate-400 leading-7">
  Empowering institutions through consultancy,
  research, training and development solutions
  across Kenya and beyond.
</p>

            {/* Social Links */}
            <div className="flex gap-4 mt-8">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all duration-300"
              >
                <FaLinkedinIn size={18} />
              </a>

              <a
                href="https://wa.me/254796311136?text=Hello%20Mindson%20Global%20Consultants,%20I%20would%20like%20to%20make%20an%20inquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-green-600 hover:border-green-600 transition-all duration-300"
              >
                <FaWhatsapp size={18} />
              </a>

              <a
                href="/"
                className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all duration-300"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-semibold mb-8">
              Company
            </h3>

            <ul className="space-y-5 text-slate-400">
              <li>
              <button
  onClick={() => {
    closeContact();
    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="hover:text-white transition"
>
  Home
</button>
              </li>

              <li>
              <button
  onClick={() => {
    closeContact();
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="hover:text-white transition"
>
  About Us
</button>
              </li>

              <li>
              <button
  onClick={() => {
    closeContact();
    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="hover:text-white transition"
>
  Services
</button>
              </li>

              <li>
              <button
  onClick={() => {
    closeContact();
    document.getElementById("team")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="hover:text-white transition"
>
  Team
</button>
              </li>

              <li>
              <button
  onClick={() => {
    closeContact();
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
  className="hover:text-white transition"
>
  Projects
</button>
              </li>

              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
        
<div className="md:col-span-3">
  <h3 className="text-2xl font-semibold mb-8">
    Get in Touch
  </h3>

  <div className="space-y-5">

    {/* Customer Care */}
    <div>
      <div className="flex items-center gap-3 text-slate-400 mb-2">
        <Phone size={16} />
        <span>Customer Care</span>
      </div>

      <a
  href="tel:+254796311136"
  className="text-white text-lg font-medium pl-7 hover:text-blue-400 transition block"
>
  +254 796 311 136
</a>
    </div>

    {/* Email */}
    <div>
      <div className="flex items-center gap-3 text-slate-400 mb-2">
        <Mail size={16} />
        <span>Need Live Support?</span>
      </div>

      <a
  href="mailto:mindsonconsultantslimited@gmail.com"
  className="text-white font-medium pl-7 hover:text-blue-400 transition block break-all"
>
  mindsonconsultantslimited@gmail.com
</a>
    </div>

    {/* Location */}
    <div>
      <div className="flex items-center gap-3 text-slate-400 mb-2">
        <MapPin size={16} />
        <span>Visit Our Office</span>
      </div>

      <a
  href="https://maps.google.com/?q=Cape+Office+Park+Kilimani+Nairobi"
  target="_blank"
  rel="noopener noreferrer"
  className="text-white leading-7 pl-7 hover:text-blue-400 transition block"
>
  Cape Office Park, 3rd Floor
  <br />
  Off Ring Road Kilimani
  <br />
  P.O. Box 3897-00200
  <br />
  Nairobi, Kenya
</a>
    </div>

  </div>
</div>

          {/* Newsletter */}
          <div className="md:col-span-3">
            <h3 className="text-2xl font-semibold mb-8">
              Newsletter
            </h3>

            <p className="text-slate-400 mb-4 leading-6">
  Get consultancy insights,
  opportunities and updates.
</p>

            <a
              href="mailto:mindsonconsultantslimited@gmail.com?subject=Newsletter Subscription"
              className="block w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-xl font-semibold text-center transition-all duration-300"
            >
              Subscribe via Email
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-800 mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
            <p>
              © 2026 Mindson Global Consultants Limited.
              All Rights Reserved.
            </p>

            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>

              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back To Top */}
      <a
        href="#home"
        className="fixed bottom-5 right-5 md:bottom-6 md:right-6 w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 z-50"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
}
