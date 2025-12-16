import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Lenis from "@studio-freight/lenis";
import {
  Heart,
  Sun,
  Mountain,
  ArrowRight,
  Menu,
  X,
  Mail,
  Instagram,
} from "lucide-react";

// ==========================================
// 1. IMAGE CONFIGURATION
// ==========================================
const IMAGES = {
  heroVideo: "/IMAGE/12.mp4",
  aboutMain: "/IMAGE/1.jpg",
  story1: "/IMAGE/2.jpg",
  story2: "/IMAGE/3.jpg",
  story3: "/IMAGE/4.jpg",
  noise: "https://grainy-gradients.vercel.app/noise.svg",
};

const THEME = {
  bg: "bg-apex-black",
  text: "text-white",
  accent: "text-apex-red",
};

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: true,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigate = (page) => setCurrentPage(page);

  return (
    <div
      className={`${THEME.bg} ${THEME.text} font-body min-h-screen overflow-x-hidden selection:bg-apex-red selection:text-white`}
    >
      <Navbar navigate={navigate} currentPage={currentPage} />

      <main>
        {currentPage === "home" && <HomePage navigate={navigate} />}
        {currentPage === "about" && <AboutPage navigate={navigate} />}
        {currentPage === "contact" && <ContactPage />}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}

// ==========================================
// NAVBAR & FOOTER
// ==========================================
function Navbar({ navigate, currentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const handleNav = (page) => {
    navigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full p-6 z-50 flex justify-between items-center mix-blend-difference">
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => handleNav("home")}
      >
        <span className="font-heading uppercase text-2xl tracking-wider text-white">
          SALHAN<span className="text-apex-red">FLIX</span>
        </span>
      </div>
      <div
        className="md:hidden text-apex-red cursor-pointer z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </div>
      <div className="hidden md:flex gap-8 font-bold uppercase tracking-widest text-xs text-white/80">
        <NavButton
          label="Home"
          active={currentPage === "home"}
          onClick={() => handleNav("home")}
        />
        <NavButton
          label="About Me"
          active={currentPage === "about"}
          onClick={() => handleNav("about")}
        />
        <NavButton
          label="Contact"
          active={currentPage === "contact"}
          onClick={() => handleNav("contact")}
        />
      </div>
      {isOpen && (
        <div className="fixed inset-0 bg-apex-black flex flex-col items-center justify-center gap-8 z-40">
          <button
            onClick={() => handleNav("home")}
            className="font-heading text-4xl uppercase text-white hover:text-apex-red"
          >
            Home
          </button>
          <button
            onClick={() => handleNav("about")}
            className="font-heading text-4xl uppercase text-white hover:text-apex-red"
          >
            About Me
          </button>
          <button
            onClick={() => handleNav("contact")}
            className="font-heading text-4xl uppercase text-white hover:text-apex-red"
          >
            Contact
          </button>
        </div>
      )}
    </nav>
  );
}

function NavButton({ label, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={`transition-colors ${
        active ? "text-apex-red" : "hover:text-apex-red"
      }`}
    >
      {label}
    </button>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="py-20 px-6 bg-apex-black border-t border-white/5 text-center">
      <h2 className="font-heading text-2xl uppercase mb-8 text-white">
        SALHAN<span className="text-apex-red">FLIX</span>
      </h2>
      <div className="flex justify-center gap-8 text-xs font-bold uppercase tracking-widest text-gray-500 mb-12">
        <button onClick={() => navigate("home")} className="hover:text-white">
          Home
        </button>
        <button onClick={() => navigate("about")} className="hover:text-white">
          About
        </button>
        <button
          onClick={() => navigate("contact")}
          className="hover:text-white"
        >
          Contact
        </button>
      </div>
      <p className="text-gray-600 text-sm">
        © 2025 SALHANFLIX. Built with Heart.
      </p>
    </footer>
  );
}

// ==========================================
// PAGE 1: HOME
// ==========================================
function HomePage({ navigate }) {
  return (
    <>
      <HeroSection navigate={navigate} />
      <HomeAboutPreview navigate={navigate} />
      <ServicesSection />
      <CTASection navigate={navigate} />
    </>
  );
}

function HeroSection({ navigate }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section
      ref={ref}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-apex-black via-apex-black/70 to-transparent z-10" />

        <video
          src={IMAGES.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover grayscale-[30%] brightness-50"
        />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative z-20 text-center px-4 max-w-5xl mt-20"
      >
        <p className="text-apex-red font-bold tracking-[0.3em] text-xs md:text-sm mb-6 uppercase">
          Fall in love with the process
        </p>
        <h1 className="font-heading text-5xl md:text-[8rem] uppercase leading-[0.9] mb-8 text-white">
          Believe in the
          <br />
          <span className="text-transparent text-stroke-red">
            Person You Are Becoming.
          </span>
        </h1>
        <p className="text-base md:text-lg text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Hard work is the highest form of self-love. Let's build something that
          lasts.
        </p>
        <CTAButton
          text="Start Your Journey"
          onClick={() => navigate("contact")}
        />
      </motion.div>
    </section>
  );
}

function HomeAboutPreview({ navigate }) {
  return (
    <section className="py-24 md:py-40 px-6 md:px-24 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <ImpactReveal>
        <div className="relative aspect-[3/4] rounded-sm overflow-hidden bg-[#111]">
          <img
            src={IMAGES.aboutMain}
            className="w-full h-full object-cover relative z-10 grayscale opacity-90"
            alt="Trainer"
          />
        </div>
      </ImpactReveal>

      <ImpactReveal delay={0.2}>
        <h2 className="font-heading text-4xl md:text-6xl uppercase mb-8 text-white leading-tight">
          Great things take <span className="text-apex-red">Heart.</span>
        </h2>
        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          <p>
            I believe that growth is a quiet process. It happens in the moments
            when you choose to keep going because you believe in where you are
            headed.
          </p>
        </div>
        <div className="mt-8">
          <button
            onClick={() => navigate("about")}
            className="text-apex-red font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all"
          >
            Read My Story <ArrowRight size={16} />
          </button>
        </div>
      </ImpactReveal>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="py-24 md:py-40 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <ImpactReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
            <h2 className="font-heading text-5xl md:text-7xl uppercase text-white">
              Nurture Your <span className="text-apex-red">Potential</span>
            </h2>
          </div>
        </ImpactReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard
            icon={<Heart size={32} />}
            title="The Guidance"
            sub="1:1 Coaching"
            desc="I will be in your corner. We will push past your limits, but we will do it with intelligence, care, and a focus on longevity."
          />
          <ServiceCard
            icon={<Sun size={32} />}
            title="The Rhythm"
            sub="Online Systems"
            desc="Consistency is the magic. I provide the structure so you can focus on the work. Show up, breathe, and execute."
          />
          <ServiceCard
            icon={<Mountain size={32} />}
            title="The Journey"
            sub="Lifestyle Design"
            desc="Patience is power. We aren't just building a body; we are building a mindset that can weather any storm."
          />
        </div>
      </div>
    </section>
  );
}

function CTASection({ navigate }) {
  return (
    <section className="py-40 px-6 text-center relative overflow-hidden flex flex-col items-center justify-center">
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-20"
        style={{ backgroundImage: `url(${IMAGES.noise})` }}
      ></div>
      <ImpactReveal>
        <p className="text-gray-400 text-sm uppercase tracking-[0.3em] mb-6">
          Your future self is waiting
        </p>
        <h2 className="font-heading text-5xl md:text-8xl uppercase relative z-10 mb-12 text-white">
          You are capable of
          <br />
          <span className="text-transparent text-stroke-red">
            Amazing Things.
          </span>
        </h2>
        <CTAButton text="Let's Talk" onClick={() => navigate("contact")} />
      </ImpactReveal>
    </section>
  );
}

// ==========================================
// PAGE 2: ABOUT
// ==========================================
function AboutPage({ navigate }) {
  return (
    <div className="pt-32 min-h-screen">
      <div className="px-6 md:px-24 max-w-4xl mx-auto mb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-apex-red font-bold tracking-[0.3em] text-xs uppercase mb-6"
        >
          The Person Behind the Process
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-heading text-5xl md:text-8xl uppercase leading-none text-white"
        >
          I Didn't Start
          <br />{" "}
          <span className="text-transparent text-stroke-red">This Way.</span>
        </motion.h1>
      </div>

      <section className="px-6 md:px-24 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
        <ImpactReveal>
          <div className="space-y-8 text-lg text-gray-300 leading-relaxed font-light">
            <p>
              Ten years ago, I walked into the gym feeling lost. I wasn't an
              athlete. I wasn't confident. I was just someone looking for a
              change, unsure if I had what it took to stick with it.
            </p>
            <p>
              The first few years were messy. I failed often. I had days where I
              wanted to quit. But slowly, I realized that the magic wasn't in
              the perfect workout—it was in the refusal to give up.
            </p>
            <p>
              <strong className="text-white">
                Consistency became my superpower.
              </strong>
            </p>
            <p>
              I built this coaching practice not for the genetic elites, but for
              the people who are willing to work hard, be patient, and trust
              that small steps forward eventually lead to mountain tops.
            </p>
          </div>
        </ImpactReveal>
        <ImpactReveal delay={0.2}>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={IMAGES.story1}
              className="rounded-sm w-full h-full object-cover grayscale opacity-80"
              alt="Training"
            />
            <div className="space-y-4">
              <img
                src={IMAGES.story2}
                className="rounded-sm w-full h-40 object-cover grayscale opacity-80"
                alt="Focus"
              />
              <img
                src={IMAGES.story3}
                className="rounded-sm w-full h-40 object-cover grayscale opacity-80"
                alt="Grit"
              />
            </div>
          </div>
        </ImpactReveal>
      </section>

      <div className="py-24 text-center">
        <CTAButton text="Reach Out To Me" onClick={() => navigate("contact")} />
      </div>
    </div>
  );
}

// ==========================================
// PAGE 3: CONTACT
// ==========================================
function ContactPage() {
  return (
    <div className="pt-32 min-h-screen px-6 md:px-24 max-w-7xl mx-auto mb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-apex-red font-bold tracking-[0.3em] text-xs uppercase mb-6"
          >
            Let's Connect
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl uppercase leading-none text-white mb-8"
          >
            Start Your
            <br />{" "}
            <span className="text-transparent text-stroke-red">
              Transformation.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 text-lg mb-12"
          >
            No pressure. Just a conversation about where you are, where you want
            to be, and how we can get there together.
          </motion.p>

          <div className="space-y-8">
            <div className="flex items-center gap-4 text-white">
              <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center text-apex-red">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500">
                  Email Me
                </p>
                <p className="text-lg">hello@thejourney.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-white">
              <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center text-apex-red">
                <Instagram size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-500">
                  Follow The Process
                </p>
                <p className="text-lg">@apex_journey</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#0f0f0f] p-8 md:p-12 rounded-sm border border-white/5"
        >
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                Your Name
              </label>
              <input
                type="text"
                className="w-full bg-transparent input-underline py-3 text-white placeholder-white/20"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                Email Address
              </label>
              <input
                type="email"
                className="w-full bg-transparent input-underline py-3 text-white placeholder-white/20"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                Your Goals
              </label>
              <select className="w-full bg-transparent input-underline py-3 text-white">
                <option className="bg-apex-black">
                  Lifestyle Transformation
                </option>
                <option className="bg-apex-black">Competition Prep</option>
                <option className="bg-apex-black">General Health</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                Tell me about yourself
              </label>
              <textarea
                rows="4"
                className="w-full bg-transparent input-underline py-3 text-white placeholder-white/20"
                placeholder="What has been your biggest struggle?"
              ></textarea>
            </div>
            <button className="w-full bg-apex-red hover:bg-apex-red-dark text-white font-heading uppercase tracking-widest py-4 transition-colors cursor-pointer">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

// ==========================================
// UTILS
// ==========================================
function CTAButton({ text, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={`relative z-10 bg-apex-red hover:bg-apex-red-dark text-white font-heading uppercase text-lg tracking-wider px-12 py-4 flex items-center gap-4 mx-auto group rounded-sm cursor-pointer`}
    >
      {text}{" "}
      <ArrowRight
        className="group-hover:translate-x-1 transition-transform"
        size={20}
      />
    </motion.button>
  );
}

function ServiceCard({ icon, title, sub, desc }) {
  return (
    <motion.div
      whileHover={{ y: -10, backgroundColor: "#111" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-apex-black border border-white/10 p-10 flex flex-col items-start gap-6 group cursor-pointer relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity text-apex-red">
        {icon}
      </div>
      <div>
        <span className="text-apex-red text-xs font-bold uppercase tracking-widest mb-2 block">
          {sub}
        </span>
        <h3 className="font-heading text-3xl uppercase text-white">{title}</h3>
      </div>
      <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-200 transition-colors">
        {desc}
      </p>
      <div className="mt-auto w-full h-[1px] bg-white/10 group-hover:bg-apex-red transition-colors duration-500"></div>
    </motion.div>
  );
}

function ImpactReveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ y: 40, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default App;
