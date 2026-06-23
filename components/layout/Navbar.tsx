export default function Navbar({
  setShowContact,
  closeContact,
}: {
  setShowContact: () => void;
  closeContact: () => void;
}) {
    return (
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
  
          <div className="flex items-center justify-between h-20">
  
            {/* Logo */}
            <div className="flex items-center gap-3">
  
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                MGC
              </div>
  
              <div>
                <h1 className="font-bold text-slate-900 text-lg">
                  Mindson Global Consultants
                </h1>
  
                <p className="text-xs text-slate-500">
                  Strategic Insight. Institutional Excellence.
                </p>
              </div>
  
            </div>
  
            {/* Menu */}
            <div className="hidden md:flex items-center gap-8">
  
            <a
  href="#home"
  onClick={closeContact}
  className="hover:text-blue-600 transition"
>
  Home
</a>

<a
  href="#about"
  onClick={closeContact}
  className="hover:text-blue-600 transition"
>
  About
</a>

<a
  href="#services"
  onClick={closeContact}
  className="hover:text-blue-600 transition"
>
  Services
</a>

<a
  href="#team"
  onClick={closeContact}
  className="hover:text-blue-600 transition"
>
  Team
</a>

<a
  href="#projects"
  onClick={closeContact}
  className="hover:text-blue-600 transition"
>
  Projects
</a>
  
              <button
  onClick={setShowContact}
  className="hover:text-blue-600 transition"
>
  Contact
</button>
  
              {/* CTA Button */}
              <button
  onClick={setShowContact}
  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
>
  Get Consultation
</button>
  
            </div>
  
          </div>
  
        </div>
      </nav>
    );
  }