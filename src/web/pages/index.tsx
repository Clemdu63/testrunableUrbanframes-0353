import { useState, useEffect, useRef, useCallback } from "react";

// Film projects data
const PROJECTS = [
  { id: 1, title: "Vies Croisées", year: "2024", videoId: "dQw4w9WgXcQ" },
  { id: 2, title: "Quartier Stories", year: "2023", videoId: "dQw4w9WgXcQ" },
  { id: 3, title: "Jeunes Voix", year: "2023", videoId: "dQw4w9WgXcQ" },
  { id: 4, title: "Urban Chronicles", year: "2022", videoId: "dQw4w9WgXcQ" },
];

// Abstract names for collective
const COLLECTIVE_NAMES = ["Sarah", "Malik", "Amina", "Jordan", "Youssef", "Leila"];

function Index() {
  const [scrollY, setScrollY] = useState(0);
  const [modalVideo, setModalVideo] = useState<string | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  // Smooth scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection observer for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2, rootMargin: "-50px" }
    );

    document.querySelectorAll(".word-reveal, .line-reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Horizontal scroll on vertical scroll
  useEffect(() => {
    const handleHorizontalScroll = () => {
      const section = document.getElementById("projects-section");
      if (!section || !horizontalRef.current) return;

      const rect = section.getBoundingClientRect();
      const sectionStart = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;

      if (rect.top <= 0 && rect.bottom >= windowHeight) {
        const scrollProgress = Math.abs(rect.top) / (sectionHeight - windowHeight);
        const maxScroll = horizontalRef.current.scrollWidth - window.innerWidth;
        horizontalRef.current.style.transform = `translateX(-${scrollProgress * maxScroll}px)`;
      }
    };

    window.addEventListener("scroll", handleHorizontalScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleHorizontalScroll);
  }, []);

  const closeModal = useCallback(() => setModalVideo(null), []);

  return (
    <div ref={containerRef} className="relative">
      {/* Film grain overlay */}
      <div className="film-grain" />
      
      {/* Cinematic vignette */}
      <div className="vignette" />

      {/* Scene 1: Opening */}
      <section className="scene bg-black flex-col gap-8">
        <div 
          className="text-center px-8"
          style={{
            opacity: Math.max(0, 1 - scrollY / 400),
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        >
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide leading-relaxed">
            {["Des", "histoires", "vraies."].map((word, i) => (
              <span
                key={i}
                className="word-reveal"
                style={{ transitionDelay: `${0.3 + i * 0.4}s` }}
              >
                {word}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide leading-relaxed mt-4">
            {["Des", "jeunes."].map((word, i) => (
              <span
                key={i}
                className="word-reveal"
                style={{ transitionDelay: `${1.5 + i * 0.4}s` }}
              >
                {word}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide leading-relaxed mt-4">
            {["Un", "quartier."].map((word, i) => (
              <span
                key={i}
                className="word-reveal"
                style={{ transitionDelay: `${2.3 + i * 0.4}s` }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60"
          style={{ opacity: Math.max(0, 0.6 - scrollY / 200) }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white to-transparent breathing" />
        </div>
      </section>

      {/* Scene 2: Identity */}
      <section className="scene bg-black flex-col relative">
        {/* Abstract grain texture background */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(ellipse at ${50 + Math.sin(scrollY * 0.001) * 20}% ${50 + Math.cos(scrollY * 0.001) * 20}%, #3f0e1a 0%, transparent 60%)`,
          }}
        />
        
        <div className="relative z-10 space-y-24 text-center px-8">
          <h2 
            className="font-display text-6xl md:text-8xl lg:text-9xl tracking-wider text-white/90 word-reveal"
            style={{ 
              transform: `translateY(${(scrollY - 600) * -0.1}px)`,
            }}
          >
            Urban Stories
          </h2>
          <p 
            className="font-serif text-2xl md:text-4xl text-white/70 italic word-reveal"
            style={{ 
              transitionDelay: "0.3s",
              transform: `translateY(${(scrollY - 700) * -0.05}px)`,
            }}
          >
            Real faces
          </p>
          <p 
            className="font-display text-4xl md:text-6xl text-[#e31812] word-reveal"
            style={{ 
              transitionDelay: "0.6s",
              transform: `translateY(${(scrollY - 800) * -0.02}px)`,
            }}
          >
            Cinema as a voice
          </p>
        </div>
      </section>

      {/* Scene 3: Projects - Film Reels */}
      <section 
        id="projects-section" 
        className="relative bg-black"
        style={{ height: "300vh" }}
      >
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div 
            ref={horizontalRef}
            className="horizontal-scroll"
          >
            {PROJECTS.map((project, i) => (
              <div
                key={project.id}
                className="film-reel-item red-glow group"
                onClick={() => setModalVideo(project.videoId)}
              >
                {/* Film strip perforations */}
                <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-around py-4 z-10">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <div key={j} className="w-4 h-6 bg-black/80 rounded-sm mx-auto" />
                  ))}
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-8 flex flex-col justify-around py-4 z-10">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <div key={j} className="w-4 h-6 bg-black/80 rounded-sm mx-auto" />
                  ))}
                </div>
                
                {/* Project frame number */}
                <div className="absolute top-4 left-12 font-display text-sm text-white/40 z-10">
                  {String(i + 1).padStart(2, "0")}
                </div>
                
                {/* Abstract visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="w-32 h-32 border border-white/20 rotate-45 transition-all duration-500 group-hover:border-[#e31812] group-hover:rotate-[55deg] group-hover:scale-110"
                  />
                </div>
                
                {/* Title reveal on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-10 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="font-display text-3xl md:text-4xl text-white">{project.title}</h3>
                  <p className="font-serif text-white/60 mt-1">{project.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 4: Vies Croisées - Documentary Style */}
      <section className="scene bg-black flex-col min-h-[150vh] py-32 px-8 relative">
        {/* Slow moving background */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `linear-gradient(180deg, transparent 0%, #3f0e1a 50%, transparent 100%)`,
            transform: `translateY(${(scrollY - 2500) * 0.05}px)`,
          }}
        />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-16">
          <h2 
            className="font-display text-5xl md:text-7xl lg:text-8xl text-center line-reveal"
          >
            Vies Croisées
          </h2>
          
          <div className="space-y-12 text-xl md:text-2xl lg:text-3xl font-serif font-light leading-relaxed text-white/80">
            <p className="line-reveal" style={{ transitionDelay: "0.2s" }}>
              <span className="text-[#e31812]">Des vies qui se croisent</span> dans l'obscurité des salles de montage.
            </p>
            <p className="line-reveal" style={{ transitionDelay: "0.4s" }}>
              Des histoires que <em>personne ne raconte</em>, jusqu'à ce que la caméra se pose.
            </p>
            <p className="line-reveal" style={{ transitionDelay: "0.6s" }}>
              Le cinéma comme <span className="text-white">outil de parole</span>, comme acte de résistance.
            </p>
            <p className="line-reveal italic text-white/60" style={{ transitionDelay: "0.8s" }}>
              Chaque image est un témoignage. Chaque plan, une vérité.
            </p>
          </div>
          
          {/* Poetic elements */}
          <div className="pt-16 text-center">
            <p className="font-serif text-lg text-white/40 line-reveal" style={{ transitionDelay: "1s" }}>
              "Le quartier parle. Nous écoutons."
            </p>
          </div>
        </div>
      </section>

      {/* Scene 5: The Human Side - Collective */}
      <section className="scene bg-black flex-col relative overflow-hidden">
        {/* Floating abstract shapes representing people */}
        <div className="absolute inset-0">
          {COLLECTIVE_NAMES.map((name, i) => {
            const positions = [
              { x: 15, y: 20 }, { x: 75, y: 15 }, { x: 25, y: 70 },
              { x: 80, y: 65 }, { x: 50, y: 40 }, { x: 60, y: 80 }
            ];
            const pos = positions[i];
            return (
              <div
                key={name}
                className="absolute abstract-shape"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  width: `${60 + i * 15}px`,
                  height: `${60 + i * 15}px`,
                  animationDelay: `${i * 0.2}s`,
                }}
                onMouseEnter={() => setHoveredName(name)}
                onMouseLeave={() => setHoveredName(null)}
              >
                {hoveredName === name && (
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-serif text-sm text-white/70 whitespace-nowrap">
                    {name}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="relative z-10 text-center px-8">
          <h2 className="font-display text-4xl md:text-6xl text-white/30 word-reveal">
            Un collectif
          </h2>
          <p className="font-serif text-xl md:text-2xl text-white/50 mt-4 max-w-lg mx-auto word-reveal" style={{ transitionDelay: "0.3s" }}>
            Pas des individus. Un mouvement.
          </p>
        </div>
      </section>

      {/* Scene 6: Call to Action */}
      <section className="scene bg-black flex-col gap-12">
        <h2 className="font-display text-5xl md:text-7xl lg:text-9xl text-center word-reveal">
          Rejoindre le cadre.
        </h2>
        
        <div className="flex flex-wrap justify-center gap-8 mt-8">
          <a 
            href="mailto:contact@urbanframes.org" 
            className="font-serif text-lg text-white/60 pulse-red word-reveal"
            style={{ transitionDelay: "0.3s" }}
          >
            contact@urbanframes.org
          </a>
        </div>
        
        <div className="flex justify-center gap-12 mt-4">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-display text-2xl text-white/40 pulse-red word-reveal"
            style={{ transitionDelay: "0.5s" }}
          >
            Instagram
          </a>
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-display text-2xl text-white/40 pulse-red word-reveal"
            style={{ transitionDelay: "0.6s" }}
          >
            YouTube
          </a>
        </div>
        
        {/* Cinematic footer line */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </section>

      {/* Video Modal */}
      <div 
        className={`modal-overlay ${modalVideo ? "active" : ""}`}
        onClick={closeModal}
      >
        {modalVideo && (
          <div 
            className="relative w-[90vw] max-w-4xl aspect-video bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${modalVideo}?autoplay=1`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 font-display text-white/60 hover:text-white text-xl transition-colors"
            >
              Fermer ×
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Index;
