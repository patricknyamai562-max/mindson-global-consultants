export default function Hero({
  setShowContact,
}: {
  setShowContact: () => void;
}) {
    return (
      <section
        id="home"
        className="relative min-h-screen bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 text-white flex items-center"
      >
        <div className="max-w-7xl mx-auto px-6 py-20S">
  
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 px-4 py-2 rounded-full mb-6">
            <span className="text-yellow-400">★</span>
            <span className="text-sm">
              Trusted by Institutions Across Kenya
            </span>
          </div>
  
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
            Strategic Insight.
            <br />
            Institutional 
            Excellence.
            <br />
            Sustainable Impact.
          </h1>
  
          {/* Description */}
          <p className="mt-6 text-xl text-slate-300 max-w-3xl">
            Mindson Global Consultants delivers advisory,
consultancy, training and research solutions that
strengthen institutions and drive sustainable growth.
          </p>
  
          {/* Buttons */}
          <div className="mt-8 flex gap-4 flex-wrap">
            <a href="#services"
  className="bg-yellow-500 hover:bg-yellow-400 transition px-6 py-3 rounded-lg font-semibold text-black inline-block"
>
  Our Services
</a>
  
            <button onClick={setShowContact}
  className="border border-white hover:bg-white hover:text-slate-900 transition px-6 py-3 rounded-lg"
>
  Contact Us
</button>
          </div>
  
          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-yellow-400">50+</h3>
              <p className="text-slate-300 text-sm mt-1">
                Projects Completed
              </p>
            </div>
  
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-yellow-400">20+</h3>
              <p className="text-slate-300 text-sm mt-1">
                Partner Institutions
              </p>
            </div>
  
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-yellow-400">10+</h3>
              <p className="text-slate-300 text-sm mt-1">
                Consultants
              </p>
            </div>
  
            <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-yellow-400">95%</h3>
              <p className="text-slate-300 text-sm mt-1">
                Client Satisfaction
              </p>
            </div>
          </div>
  
        </div>
      </section>
    );
  }