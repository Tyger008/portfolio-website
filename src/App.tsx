import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hls from "hls.js";
import { ArrowUpRight, Github, Instagram, Linkedin, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const hlsSource = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const projects = [
  {
    title: "Project Placeholder 01",
    tag: "Coming soon",
    span: "md:col-span-7",
    ratio: "aspect-[1.15/1]",
  },
  {
    title: "Project Placeholder 02",
    tag: "Case study",
    span: "md:col-span-5",
    ratio: "aspect-[0.82/1]",
  },
  {
    title: "Project Placeholder 03",
    tag: "Prototype",
    span: "md:col-span-5",
    ratio: "aspect-[0.85/1]",
  },
  {
    title: "Project Placeholder 04",
    tag: "In progress",
    span: "md:col-span-7",
    ratio: "aspect-[1.18/1]",
  },
];

const explorations = [
  "Gallery Placeholder 01",
  "Gallery Placeholder 02",
  "Gallery Placeholder 03",
  "Gallery Placeholder 04",
  "Gallery Placeholder 05",
  "Gallery Placeholder 06",
];

function useHlsVideo(videoRef: React.RefObject<HTMLVideoElement>, source: string) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(source);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = source;
    }

    return () => {
      hls?.destroy();
    };
  }, [source, videoRef]);
}

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const words = ["Design", "Create", "Inspire"];

  useEffect(() => {
    const start = performance.now();
    let completeTimer: number | undefined;
    let frame = 0;

    const tick = (time: number) => {
      const progress = Math.min((time - start) / 2700, 1);
      const nextCount = Math.floor(progress * 100);
      setCount(nextCount);
      setWordIndex(Math.min(Math.floor((time - start) / 900), words.length - 1));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        completeTimer = window.setTimeout(onComplete, 400);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (completeTimer) window.clearTimeout(completeTimer);
    };
  }, [onComplete, words.length]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-bg"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <motion.div
        className="absolute left-6 top-6 text-xs uppercase tracking-[0.3em] text-muted md:left-10 md:top-10"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Portfolio
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={words[wordIndex]}
            className="font-display text-4xl italic text-text-primary/80 md:text-6xl lg:text-7xl"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {words[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-8 right-6 font-display text-6xl tabular-nums text-text-primary md:bottom-10 md:right-10 md:text-8xl lg:text-9xl">
        {String(count).padStart(3, "0")}
      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-stroke/50">
        <div
          className="accent-gradient h-full origin-left"
          style={{
            transform: `scaleX(${count / 100})`,
            boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
          }}
        />
      </div>
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
      const sections = ["Home", "Work", "Resume"];
      let current = "Home";
      for (const label of sections) {
        const id = label === "Home" ? "home" : label === "Resume" ? "contact" : "work";
        const el = document.getElementById(id);
        if (el && el.offsetTop - 180 <= window.scrollY) current = label;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (label: string) => {
    const id = label === "Home" ? "home" : label === "Resume" ? "contact" : "work";
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <div
        className={`inline-flex items-center rounded-full border border-white/10 bg-surface px-2 py-2 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => jumpTo("Home")}
          className="group grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(90deg,#89AACC_0%,#4E85BF_100%)] p-[2px] transition hover:scale-110 hover:bg-[linear-gradient(90deg,#4E85BF_0%,#89AACC_100%)]"
          aria-label="Back to home"
        >
          <span className="grid h-full w-full place-items-center rounded-full bg-bg font-display text-[13px] italic text-text-primary">
            AM
          </span>
        </button>
        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" />
        {["Home", "Work", "Resume"].map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => jumpTo(label)}
            className={`rounded-full px-3 py-1.5 text-xs transition sm:px-4 sm:py-2 sm:text-sm ${
              active === label ? "bg-stroke/50 text-text-primary" : "text-muted hover:bg-stroke/50 hover:text-text-primary"
            }`}
          >
            {label}
          </button>
        ))}
        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" />
        <a href="mailto:marinescuayan2017@gmail.com" className="gradient-ring relative ml-1 rounded-full text-xs sm:text-sm">
          <span className="relative z-10 inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-text-primary backdrop-blur-md sm:px-4 sm:py-2">
            Get in touch <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </nav>
  );
}

function VideoBackground({ flipped = false, overlay = "bg-black/20" }: { flipped?: boolean; overlay?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useHlsVideo(videoRef, hlsSource);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        className={`absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover ${
          flipped ? "scale-y-[-1]" : ""
        }`}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className={`absolute inset-0 ${overlay}`} />
    </div>
  );
}

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Designer", "Developer", "Student", "Builder"];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length);
    }, 2000);
    return () => window.clearInterval(interval);
  }, [roles.length]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".name-reveal", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.1 })
        .fromTo(
          ".blur-in",
          { opacity: 0, filter: "blur(10px)", y: 20 },
          { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
          0.3,
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center">
      <VideoBackground />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-muted">COLLECTION '26</p>
        <h1 className="name-reveal mb-6 font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary md:text-8xl lg:text-9xl">
          Ayan Marinescu
        </h1>
        <p className="blur-in mb-5 text-lg text-text-primary/80 md:text-xl">
          A{" "}
          <span key={roleIndex} className="inline-block animate-role-fade-in font-display italic text-text-primary">
            {roles[roleIndex]}
          </span>{" "}
          lives in Italy.
        </p>
        <p className="blur-in mb-12 max-w-md text-sm leading-7 text-muted md:text-base">
          Designing thoughtful software and digital products that make people's lives simpler.
        </p>
        <div className="blur-in inline-flex flex-wrap items-center justify-center gap-4">
          <a href="#work" className="gradient-ring relative rounded-full text-sm transition hover:scale-105">
            <span className="relative z-10 inline-flex rounded-full bg-text-primary px-7 py-3.5 text-bg transition hover:bg-bg hover:text-text-primary">
              See Works
            </span>
          </a>
          <a href="mailto:marinescuayan2017@gmail.com" className="gradient-ring relative rounded-full text-sm transition hover:scale-105">
            <span className="relative z-10 inline-flex rounded-full border-2 border-stroke bg-bg px-7 py-3.5 text-text-primary transition hover:border-transparent">
              Reach out...
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">SCROLL</div>
        <div className="relative mx-auto h-10 w-px overflow-hidden bg-stroke">
          <span className="accent-gradient absolute left-0 top-0 h-5 w-px animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  italic,
  text,
  action,
}: {
  eyebrow: string;
  title: string;
  italic: string;
  text: string;
  action?: string;
}) {
  return (
    <motion.div
      className="mb-10 flex items-end justify-between gap-8 md:mb-14"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div>
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-stroke" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted">{eyebrow}</span>
        </div>
        <h2 className="mb-4 text-4xl leading-tight text-text-primary md:text-6xl">
          {title} <span className="font-display italic">{italic}</span>
        </h2>
        <p className="max-w-lg text-sm leading-7 text-muted md:text-base">{text}</p>
      </div>
      {action && (
        <a href="#contact" className="gradient-ring relative hidden rounded-full md:inline-flex">
          <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-bg px-5 py-3 text-sm text-text-primary">
            {action} <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>
      )}
    </motion.div>
  );
}

function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          italic="projects"
          text="A selection of projects I've worked on, from concept to launch."
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface ${project.span} ${project.ratio}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(137,170,204,0.2),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
              <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:14px_14px]" />
              <div className="absolute inset-6 flex flex-col justify-between rounded-2xl border border-white/10 p-5 transition duration-500 group-hover:border-white/20">
                <span className="w-fit rounded-full border border-stroke bg-bg/50 px-3 py-1 text-xs uppercase tracking-[0.25em] text-muted">
                  {project.tag}
                </span>
                <div>
                  <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">0{index + 1}</p>
                  <h3 className="max-w-sm font-display text-4xl italic leading-none text-text-primary md:text-5xl">
                    {project.title}
                  </h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: content,
        pinSpacing: false,
      });

      itemsRef.current.forEach((item, index) => {
        if (!item) return;
        gsap.fromTo(
          item,
          { y: index % 2 === 0 ? 180 : -120 },
          {
            y: index % 2 === 0 ? -260 : 220,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[300vh] overflow-hidden bg-bg">
      <div ref={contentRef} className="relative z-10 flex h-screen items-center justify-center px-6 text-center">
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">Explorations</span>
            <span className="h-px w-8 bg-stroke" />
          </div>
          <h2 className="mb-5 text-5xl leading-none text-text-primary md:text-7xl">
            <span className="font-display italic">Gallery</span>
          </h2>
          <p className="mx-auto mb-8 max-w-md text-sm leading-7 text-muted md:text-base">
            A growing visual archive from my learning path: small experiments, project notes, and ideas shaping how I build.
          </p>
          <a href="#work" className="gradient-ring relative inline-flex rounded-full">
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3 text-sm text-text-primary">
              Explore ideas <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="mx-auto grid min-h-full max-w-[1400px] grid-cols-2 gap-12 px-6 py-[18vh] md:gap-40 md:px-16">
          <div className="space-y-72">
            {explorations.filter((_, index) => index % 2 === 0).map((item, index) => (
              <button
                key={item}
                ref={(el) => (itemsRef.current[index * 2] = el)}
                type="button"
                onClick={() => setLightbox(item)}
                className="pointer-events-auto relative flex aspect-square w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-surface p-6 text-left shadow-2xl shadow-black/30 transition hover:scale-[1.03] hover:border-white/20"
                style={{ rotate: `${index % 2 === 0 ? -5 : 4}deg` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(137,170,204,0.24),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.1),rgba(255,255,255,0.02))]" />
                <span className="relative z-10 text-xs uppercase tracking-[0.3em] text-muted">Soon</span>
                <span className="relative z-10 font-display text-4xl italic leading-none text-text-primary">{item}</span>
              </button>
            ))}
          </div>
          <div className="mt-48 space-y-72 justify-self-end">
            {explorations.filter((_, index) => index % 2 === 1).map((item, index) => (
              <button
                key={item}
                ref={(el) => (itemsRef.current[index * 2 + 1] = el)}
                type="button"
                onClick={() => setLightbox(item)}
                className="pointer-events-auto relative flex aspect-square w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-surface p-6 text-left shadow-2xl shadow-black/30 transition hover:scale-[1.03] hover:border-white/20"
                style={{ rotate: `${index % 2 === 0 ? 5 : -4}deg` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(137,170,204,0.24),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.1),rgba(255,255,255,0.02))]" />
                <span className="relative z-10 text-xs uppercase tracking-[0.3em] text-muted">Soon</span>
                <span className="relative z-10 font-display text-4xl italic leading-none text-text-primary">{item}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.button
            type="button"
            className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-6 backdrop-blur-md"
            onClick={() => setLightbox(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="grid aspect-square w-full max-w-[520px] place-items-center rounded-3xl border border-white/10 bg-surface p-8 text-center"
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
            >
              <span className="font-display text-5xl italic text-text-primary">{lightbox}</span>
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}

function Stats() {
  const stats = [
    ["6", "Years Experience"],
    ["30+", "Projects Done"],
    ["Always", "Learning"],
  ];

  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 px-6 md:grid-cols-3 md:px-10 lg:px-16">
        {stats.map(([value, label]) => (
          <motion.div
            key={label}
            className="border-y border-stroke py-10 text-center md:py-14"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="font-display text-6xl italic text-text-primary md:text-7xl">{value}</div>
            <div className="mt-3 text-xs uppercase tracking-[0.3em] text-muted">{label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const socials = useMemo<Array<[string, LucideIcon]>>(
    () => [
      ["X", X],
      ["Instagram", Instagram],
      ["LinkedIn", Linkedin],
      ["GitHub", Github],
    ],
    [],
  );
  const socialLinks: Record<string, string> = {
    X: "#",
    Instagram: "#",
    LinkedIn: "#",
    GitHub: "https://github.com/Tyger008",
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" className="relative overflow-hidden bg-bg pb-8 pt-16 md:pb-12 md:pt-20">
      <VideoBackground flipped overlay="bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/60 to-bg" />

      <div className="relative z-10 overflow-hidden whitespace-nowrap py-8">
        <div ref={marqueeRef} className="inline-flex">
          {[...Array(10)].map((_, index) => (
            <span key={index} className="px-6 font-display text-6xl italic text-text-primary/20 md:text-9xl">
              BUILDING THE FUTURE -
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-6 py-16 text-center md:px-10 lg:px-16">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">Let's make something useful</p>
        <h2 className="mb-8 max-w-3xl text-5xl leading-none text-text-primary md:text-7xl">
          Have an idea worth <span className="font-display italic">building?</span>
        </h2>
        <a href="mailto:marinescuayan2017@gmail.com" className="gradient-ring relative rounded-full">
          <span className="relative z-10 inline-flex rounded-full bg-text-primary px-7 py-3.5 text-sm text-bg transition hover:bg-bg hover:text-text-primary">
            marinescuayan2017@gmail.com
          </span>
        </a>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col gap-5 border-t border-stroke px-6 pt-8 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <div className="flex flex-wrap gap-3">
          {socials.map(([label, Icon]) => (
            <a
              key={label}
              href={socialLinks[label]}
              target={socialLinks[label].startsWith("http") ? "_blank" : undefined}
              rel={socialLinks[label].startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full border border-stroke px-4 py-2 text-sm text-muted transition hover:border-white/20 hover:text-text-primary"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
        </div>
        <div className="inline-flex items-center gap-3 text-sm text-muted">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          Available for projects
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-bg font-body text-text-primary">
      <AnimatePresence>{isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}</AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: isLoading ? 0 : 1 }} transition={{ duration: 0.8 }}>
        <Navbar />
        <main>
          <Hero />
          <SelectedWorks />
          <Explorations />
          <Stats />
          <Contact />
        </main>
      </motion.div>
    </div>
  );
}
