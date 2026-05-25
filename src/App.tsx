import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Globe,
  Camera,
  MapPin,
  ShoppingBag,
  Heart,
  BookOpen,
  Users,
  Trophy,
  Megaphone,
  Store,
  Video,
  Monitor,
  Palette,
  Bot,
  Calendar,
  FolderOpen,
  Award,
  Github,
  Youtube,
  MessageCircle,
  Mail,
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} ${delay === 1 ? 'reveal-delay-1' : ''} ${delay === 2 ? 'reveal-delay-2' : ''} ${delay === 3 ? 'reveal-delay-3' : ''} ${delay === 4 ? 'reveal-delay-4' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

const NAV_ITEMS = ['About', 'Experience', 'Projects', 'Activities', 'Gallery', 'Contact'];

const EXPERIENCES = [
  { title: 'Mengembangkan Website Indonesia History', icon: Globe, desc: 'Website sejarah interaktif Indonesia' },
  { title: 'Mengembangkan Website Photo Exchanger', icon: Camera, desc: 'Platform pertukaran foto' },
  { title: 'Mengembangkan Website Encountera', icon: MapPin, desc: 'Platform pertemuan dan koneksi' },
  { title: 'Mengembangkan Website Diponegoro Laundry', icon: ShoppingBag, desc: 'Website layanan laundry' },
  { title: 'Mengembangkan Website Aura Medistra Semarang', icon: Heart, desc: 'Website kesehatan dan medis' },
  { title: 'Perlombaan Al Hazen Community', icon: Trophy, desc: 'Kompetisi sains dan kreativitas' },
  { title: 'Perlombaan UI/UX Semarang — GreenNusa', icon: Palette, desc: 'Kompetisi desain dengan project GreenNusa' },
  { title: 'Mengadakan Kursus UI/UX untuk Pemula', icon: BookOpen, desc: 'Workshop desain antarmuka pengguna' },
  { title: 'Mengadakan Kursus Lego Robotik', icon: Bot, desc: 'Workshop robotik dan engineering' },
  { title: 'Menyebarkan Brosur NUSA Belajar', icon: Megaphone, desc: 'Penyebaran informasi ke beberapa sekolah' },
  { title: 'Menjual Barang Online via Discord & Game', icon: Store, desc: 'Pengalaman jual beli digital' },
  { title: 'Membuat Video Tutorial Toko Online', icon: Video, desc: 'Konten edukasi e-commerce' },
  { title: 'Event GDG Google Developer Group', icon: Monitor, desc: 'Kegiatan developer community' },
];

const PROJECTS = [
  { name: 'Indonesia History', desc: 'Website sejarah interaktif yang menyajikan informasi sejarah Indonesia secara menarik dan edukatif.', icon: Globe, link: 'https://indonesiahistory.netlify.app/' },
  { name: 'Photo Exchanger', desc: 'Platform pertukaran foto yang memungkinkan pengguna berbagi dan menukar karya fotografi.', icon: Camera, link: 'https://photoexchanger.netlify.app/' },
  { name: 'Encountera', desc: 'Platform pertemuan digital untuk menghubungkan orang-orang dengan minat dan tujuan serupa.', icon: MapPin, link: 'https://encounteras.netlify.app/' },
  { name: 'Diponegoro Laundry', desc: 'Website layanan laundry dengan sistem pemesanan online dan tracking pesanan.', icon: ShoppingBag, link: 'https://diponegorolaundry.com/' },
  { name: 'Aura Medistra Semarang', desc: 'Website kesehatan untuk klinik Aura Medistra Semarang dengan fitur informasi dan pendaftaran.', icon: Heart, link: 'https://auramedistrasemarang.netlify.app/' },
];

const ACTIVITIES = [
  { title: 'Kursus UI/UX', desc: 'Mengadakan kursus desain antarmuka untuk pemula', icon: Palette },
  { title: 'Kursus Lego Robotik', desc: 'Workshop robotik dan engineering dasar', icon: Bot },
  { title: 'Event Developer', desc: 'Mengikuti kegiatan GDG dan komunitas developer', icon: Monitor },
  { title: 'Kompetisi', desc: 'Perlombaan Al Hazen dan UI/UX Semarang', icon: Trophy },
  { title: 'Penyebaran Brosur', desc: 'Menyebarkan brosur NUSA Belajar ke sekolah', icon: Megaphone },
  { title: 'Project Kelompok', desc: 'Pengalaman kerja tim dan kolaborasi', icon: Users },
];

const GALLERY_ITEMS = [
  { label: 'Sertifikat', icon: Award },
  { label: 'Kegiatan', icon: Calendar },
  { label: 'Event', icon: Users },
  { label: 'Workshop', icon: BookOpen },
  { label: 'Project', icon: FolderOpen },
];

function LoadingScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <div
      onClick={onEnter}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white cursor-pointer transition-opacity duration-700"
    >
      <div className="text-center">
        <p className="font-heading text-2xl md:text-3xl font-medium text-black loading-pulse select-none">
          Klik untuk melanjutkan
        </p>
        <p className="mt-4 text-mono-400 text-sm font-body">Aditama Putra Prabaswara</p>
      </div>
    </div>
  );
}

function Navbar({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => scrollTo('hero')} className="font-display text-lg font-semibold tracking-tight">
            APP
          </button>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`nav-link text-sm font-heading font-medium transition-colors ${activeSection === item.toLowerCase() ? 'text-black' : 'text-mono-500 hover:text-black'
                  }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-mono-200">
          <div className="px-6 py-4 space-y-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className="block text-sm font-heading font-medium text-mono-700 hover:text-black transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-3xl mx-auto">
        <RevealSection>
          <p className="font-heading text-sm md:text-base tracking-[0.2em] uppercase text-mono-400 mb-6">
            Portfolio
          </p>
        </RevealSection>

        <RevealSection delay={1}>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6">
            Aditama Putra
            <br />
            Prabaswara
          </h1>
        </RevealSection>

        <RevealSection delay={2}>
          <p className="font-heading text-base md:text-lg text-mono-500 mb-4">
            Student &bull; Creative Learner &bull; Explorer
          </p>
        </RevealSection>

        <RevealSection delay={3}>
          <p className="font-body text-sm md:text-base text-mono-500 leading-relaxed max-w-xl mx-auto mb-10">
            Seseorang yang aktif dalam berbagai kegiatan, project kreatif, pembelajaran,
            serta pengalaman organisasi dan pengembangan diri.
          </p>
        </RevealSection>

        <RevealSection delay={4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollTo('experience')}
              className="px-8 py-3 bg-black text-white text-sm font-heading font-medium rounded-sm hover:bg-mono-800 transition-colors"
            >
              Lihat Pengalaman
            </button>
            <button
              onClick={() => scrollTo('projects')}
              className="px-8 py-3 border border-black text-black text-sm font-heading font-medium rounded-sm hover:bg-black hover:text-white transition-colors"
            >
              Project Saya
            </button>
          </div>
        </RevealSection>

        <RevealSection delay={4}>
          <div className="mt-16">
            <ChevronDown size={20} className="mx-auto text-mono-300 animate-bounce" />
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <RevealSection>
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-mono-400 mb-4">Tentang</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-12">Sedikit tentang diri</h2>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <RevealSection delay={1}>
            <div className="space-y-5 font-body text-sm md:text-base text-mono-600 leading-relaxed">
              <p>
                Saya berasal dari <span className="text-black font-medium">Nusa Boarding School</span>,
                sebuah lingkungan yang mengajarkan kedisiplinan, kemandirian, dan semangat belajar.
              </p>
              <p>
                Aktif mengikuti berbagai kegiatan — mulai dari pengembangan website,
                kompetisi desain, hingga mengadakan kursus dan workshop untuk orang lain.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={2}>
            <div className="space-y-5 font-body text-sm md:text-base text-mono-600 leading-relaxed">
              <p>
                Saya senang belajar hal baru dan selalu mencari kesempatan untuk berkembang.
                Setiap pengalaman — baik sukses maupun tantangan — menjadi bagian dari perjalanan.
              </p>
              <p>
                Memiliki pengalaman dalam <span className="text-black font-medium">kerja tim</span>,{' '}
                <span className="text-black font-medium">kreativitas</span>, dan{' '}
                <span className="text-black font-medium">komunikasi</span> yang terus diasah
                melalui berbagai project dan kegiatan.
              </p>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 bg-mono-50">
      <div className="max-w-4xl mx-auto">
        <RevealSection>
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-mono-400 mb-4">Pengalaman</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-16">Perjalanan & Kegiatan</h2>
        </RevealSection>

        <div className="relative pl-8">
          <div className="timeline-line" />

          {EXPERIENCES.map((exp, i) => (
            <RevealSection key={i} delay={i % 3 === 0 ? 1 : i % 3 === 1 ? 2 : 3}>
              <div className="relative pb-10 last:pb-0">
                <div className="timeline-dot" />
                <div className="ml-6 group">
                  <div className="flex items-start gap-3">
                    <exp.icon size={16} className="mt-1 text-mono-400 flex-shrink-0" />
                    <div>
                      <h3 className="font-heading text-sm md:text-base font-medium text-black group-hover:text-mono-700 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="font-body text-xs md:text-sm text-mono-400 mt-1">{exp.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <RevealSection>
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-mono-400 mb-4">Project</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-16">Karya & Project</h2>
        </RevealSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <RevealSection key={i} delay={(i % 3) + 1}>
              <div className="project-card border border-mono-200 rounded-sm p-6 bg-white h-full flex flex-col">

                <div className="w-10 h-10 flex items-center justify-center border border-mono-200 rounded-sm mb-5">
                  <project.icon size={18} className="text-mono-600" />
                </div>

                <h3 className="font-heading text-base font-medium mb-2">
                  {project.name}
                </h3>

                <p className="font-body text-sm text-mono-500 leading-relaxed flex-1 mb-5">
                  {project.desc}
                </p>

                {/* Tombol Visit */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-heading font-medium text-black hover:text-mono-600 transition-colors group/btn"
                >
                  Visit
                  <ArrowUpRight
                    size={14}
                    className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                  />
                </a>

              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ActivitiesSection() {
  return (
    <section id="activities" className="py-24 md:py-32 px-6 bg-mono-50">
      <div className="max-w-5xl mx-auto">
        <RevealSection>
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-mono-400 mb-4">Aktivitas</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-16">Kegiatan & Pengalaman</h2>
        </RevealSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACTIVITIES.map((act, i) => (
            <RevealSection key={i} delay={(i % 3) + 1}>
              <div className="activity-card border border-mono-200 rounded-sm p-5 bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 flex items-center justify-center border border-mono-200 rounded-sm flex-shrink-0">
                    <act.icon size={16} className="text-mono-600" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-medium mb-1">{act.title}</h3>
                    <p className="font-body text-xs text-mono-400 leading-relaxed">{act.desc}</p>
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section id="gallery" className="py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <RevealSection>
          <p className="font-heading text-sm tracking-[0.2em] uppercase text-mono-400 mb-4">Galeri</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-16">Dokumentasi</h2>
        </RevealSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {GALLERY_ITEMS.map((item, i) => (
            <RevealSection key={i} delay={(i % 3) + 1}>
              <div className="gallery-item border border-mono-200 rounded-sm p-6 bg-white text-center cursor-pointer">
                <item.icon size={24} className="mx-auto mb-3 text-mono-400" strokeWidth={1.5} />
                <p className="font-heading text-sm font-medium">{item.label}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const contacts = [
    { label: 'GitHub', icon: Github, href: 'https://github.com/dityaaaf' },
    { label: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/@Aditama7f' },
    { label: 'Discord', icon: MessageCircle, href: 'https://discord.gg/6ruThFVdNt' },
    { label: 'Email', icon: Mail, href: 'https://mailto:[adit@nusabs.sch.id]' },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-mono-50">
  <div className="max-w-3xl mx-auto text-center">
    
    <RevealSection>
      <p className="font-heading text-sm tracking-[0.2em] uppercase text-mono-400 mb-4">
        Kontak
      </p>

      <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
        Hubungi Saya
      </h2>

      <p className="font-body text-sm md:text-base text-mono-500 mb-12">
        Jangan ragu untuk terhubung melalui platform di bawah ini.
      </p>
    </RevealSection>

    <RevealSection delay={1}>
      <div className="flex items-center justify-center gap-6 md:gap-8">
        
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2"
          >
            <div className="w-12 h-12 flex items-center justify-center border border-mono-200 rounded-sm group-hover:bg-black group-hover:border-black transition-all duration-300">
              
              <c.icon
                size={18}
                className="text-mono-500 group-hover:text-white transition-colors duration-300"
              />

            </div>

            <span className="font-heading text-xs text-mono-400 group-hover:text-black transition-colors">
              {c.label}
            </span>
          </a>
        ))}

      </div>
    </RevealSection>
  </div>
</section>
  );
}

function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-mono-100">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-body text-xs text-mono-400">
          &copy; 2026 Aditama Putra Prabaswara
        </p>
      </div>
    </footer>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const handleEnter = useCallback(() => {
    setFadeOut(true);
    setTimeout(() => setLoading(false), 700);
  }, []);

  useEffect(() => {
    const sections = ['about', 'experience', 'projects', 'activities', 'gallery', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [loading]);

  if (loading) {
    return (
      <div className={fadeOut ? 'opacity-0' : 'opacity-100'} style={{ transition: 'opacity 0.7s ease' }}>
        <LoadingScreen onEnter={handleEnter} />
      </div>
    );
  }

  return (
    <div className="font-body">
      <Navbar activeSection={activeSection} />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ActivitiesSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
