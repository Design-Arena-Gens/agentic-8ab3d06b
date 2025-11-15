'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const BRUTAL_EASE = [0.21, 0.6, 0.35, 1] as const;
const LUSH_EASE = [0.16, 1, 0.3, 1] as const;

type SpotlightProps = {
  radius?: number;
};

function Spotlight({ radius = 220 }: SpotlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 15 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 15 });

  const clipPath = useTransform(
    [smoothX, smoothY],
    ([x, y]) => `circle(${radius}px at ${x}px ${y}px)`
  );

  useEffect(() => {
    const updateMousePosition = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-br from-neon-pink/40 via-transparent to-neon-cyan/40 blur-3xl"
      style={{ clipPath }}
    />
  );
}

type NeonFrameProps = {
  children: React.ReactNode;
  hue?: string;
};

function NeonFrame({ children, hue = 'cyan' }: NeonFrameProps) {
  const glowMap: Record<string, string> = {
    cyan: 'shadow-[0_0_24px_rgba(42,247,255,0.45)]',
    pink: 'shadow-[0_0_24px_rgba(255,94,223,0.45)]',
    lime: 'shadow-[0_0_24px_rgba(180,255,57,0.45)]',
    orange: 'shadow-[0_0_24px_rgba(255,122,24,0.45)]',
  };

  return (
    <div
      className={`relative border-4 border-ink bg-bone p-6 transition-transform duration-300 ease-out hover:-translate-y-2 hover:translate-x-2 hover:rotate-[-1deg] hover:shadow-brutal`}
    >
      <div
        className={`pointer-events-none absolute inset-0 border-2 border-dashed border-ink/40`}
      />
      <div
        className={`absolute inset-x-4 top-3 h-1 bg-ink`}
        aria-hidden="true"
      />
      <div className={`relative z-10 ${glowMap[hue] ?? glowMap['cyan']}`}>
        {children}
      </div>
    </div>
  );
}

function Marquee() {
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection((prev) => prev * -1);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="overflow-hidden border-y-4 border-ink bg-ink text-bone">
      <motion.div
        animate={{ x: direction > 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ ease: 'linear', duration: 16, repeat: Infinity }}
        className="flex whitespace-nowrap text-lg font-display uppercase tracking-[0.35em]"
      >
        {Array.from({ length: 2 }).map((_, outer) => (
          <span key={outer} className="flex items-center gap-8 py-4">
            <span className="text-neon-lime">◎</span>
            <span>stay weird</span>
            <span className="text-neon-pink">◎</span>
            <span>embrace the odd</span>
            <span className="text-neon-cyan">◎</span>
            <span>hack the vibe</span>
            <span className="text-neon-orange">◎</span>
            <span>dorksense</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

const sectionVariants = {
  hidden: { opacity: 0, y: 70, rotate: -2 },
  visible: { opacity: 1, y: 0, rotate: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: BRUTAL_EASE },
  },
};

export default function Page() {
  return (
    <div className="relative">
      <Spotlight />
      <header className="hs-grid relative min-h-screen overflow-hidden px-6 py-16 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: LUSH_EASE }}
          className="relative z-[2] mx-auto flex max-w-6xl flex-col gap-12"
        >
          <div className="flex flex-col gap-8 border-4 border-ink bg-bone px-8 py-10 shadow-brutal sm:px-12">
            <div className="flex items-center justify-between text-xs font-display uppercase tracking-[0.45em] text-ink/60">
              <span>issue 001</span>
              <span>odd frequencies</span>
              <span>since 20XX</span>
            </div>
            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8, ease: LUSH_EASE }}
              className="text-balance font-display text-5xl leading-tight tracking-tight text-ink md:text-6xl lg:text-7xl"
            >
              dorksense: a neon-drenched sanctuary for radical misfits &amp;
              ecstatic imaginations.
            </motion.h1>
            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.8, ease: LUSH_EASE }}
              className="max-w-3xl text-lg leading-relaxed text-ink/80 md:text-xl"
            >
              Plug into an analog-future broadcast of color storms, rebellious
              typography, cybernetic zines, and glitch-positive audio rituals.
              This is where the outliers orchestrate tomorrow.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Link
                href="#dispatch"
                className="brutal-link bg-neon-pink text-ink shadow-brutal hover:bg-neon-lime"
              >
                Enter the dispatch
              </Link>
              <Link
                href="#blueprints"
                className="brutal-link bg-neon-cyan text-ink shadow-brutal hover:bg-neon-orange"
              >
                Decode blueprints
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="pointer-events-none absolute -left-16 bottom-12 z-[1] hidden h-64 w-64 rotate-3 overflow-hidden border-4 border-ink bg-ink shadow-brutal sm:block"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
            className="absolute inset-6 rounded-full border-2 border-neon-lime"
          />
          <motion.div
            animate={{ rotate: [0, -360] }}
            transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
            className="absolute inset-12 rounded-full border-2 border-neon-pink"
          />
          <motion.span className="absolute inset-0 grid place-items-center font-display text-2xl uppercase tracking-[0.5em] text-bone">
            hum
          </motion.span>
        </motion.div>
      </header>

      <Marquee />

      <section
        id="dispatch"
        className="relative z-10 overflow-hidden px-6 py-24 md:px-16 lg:px-24"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -120px 0px' }}
          variants={sectionVariants}
          transition={{ duration: 0.6, ease: BRUTAL_EASE }}
          className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.2fr_0.8fr]"
        >
          <NeonFrame hue="lime">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.4em] text-ink/60">
                <span className="h-2 w-2 bg-ink" />
                Frequency map
              </div>
              <h2 className="text-balance font-display text-4xl text-ink md:text-5xl">
                Broadcast dispatch
              </h2>
              <p className="text-pretty text-ink/80">
                Each transmission is a sensory experiment. A weekly drop of
                cybernetic poetry, brutalist motion studies, and hand-built
                circuits that glitch on purpose. Oxygenate your inner renegade.
              </p>
              <ul className="grid gap-4 text-sm uppercase tracking-[0.2em] text-ink">
                <li className="flex items-center justify-between border-2 border-ink bg-neon-cyan px-4 py-3 shadow-brutal">
                  <span>▶ Neon audio log</span>
                  <span className="font-display">Volume 37</span>
                </li>
                <li className="flex items-center justify-between border-2 border-ink bg-neon-pink px-4 py-3 shadow-brutal">
                  <span>◎ Kinetic zine drop</span>
                  <span className="font-display">Issue 19</span>
                </li>
                <li className="flex items-center justify-between border-2 border-ink bg-neon-lime px-4 py-3 shadow-brutal">
                  <span>✶ Code-art pattern</span>
                  <span className="font-display">Patch 5</span>
                </li>
              </ul>
            </div>
          </NeonFrame>

          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-80px 0px' }}
              transition={{ delay: 0.1, duration: 0.8, ease: BRUTAL_EASE }}
              className="brutal-card flex flex-col gap-4 bg-neon-orange text-ink shadow-brutal"
            >
              <div className="border-b-4 border-ink px-5 py-3 font-display text-xs uppercase tracking-[0.4em]">
                Live feed
              </div>
              <div className="px-6 py-6 text-pretty text-base leading-relaxed">
                Our analog satellites caught a rogue aurora bending over
                industrial ruins. We re-sampled the light frequencies into a
                modular synth patch. The result: an ultraviolet lullaby for
                rebel dreamers.
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px 0px' }}
            >
              <NeonFrame hue="pink">
                <figure className="flex flex-col gap-6">
                  <blockquote className="text-pretty text-ink/80">
                    “Dorksense is a ritual, not a newsletter. It&apos;s the static
                    between channels where you hear the future whisper your
                    name.”
                  </blockquote>
                  <figcaption className="font-display text-sm uppercase tracking-[0.3em] text-ink">
                    — signal artist // 5a73-lab
                  </figcaption>
                </figure>
              </NeonFrame>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section
        id="blueprints"
        className="relative z-10 overflow-hidden px-6 py-24 md:px-16 lg:px-24"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -120px 0px' }}
          variants={sectionVariants}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-6xl flex-col gap-12"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.4em] text-ink/60">
              <span className="h-2 w-12 bg-ink" />
              Brutalist blueprints
            </div>
            <h2 className="text-balance font-display text-4xl text-ink md:text-5xl">
              Hypercolor concept lab
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                title: 'Chromatic towers',
                copy: 'Stackable acrylic modules infused with neon plasma. Designed for modular architecture that glows against brutal concrete.',
                hue: 'cyan',
              },
              {
                title: 'Sonic alleyways',
                copy: 'Urban tunnels tuned to play resonant frequencies as you walk through. Every footstep remixes the soundtrack.',
                hue: 'orange',
              },
              {
                title: 'Data flora',
                copy: 'Speculative plants that photosynthesize data streams, translating light packets into sensory poetry.',
                hue: 'lime',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px 0px' }}
                transition={{ delay: index * 0.1 }}
              >
                <NeonFrame hue={item.hue}>
                  <article className="flex flex-col gap-4">
                    <h3 className="font-display text-2xl uppercase tracking-[0.2em] text-ink">
                      {item.title}
                    </h3>
                    <p className="text-pretty text-sm leading-relaxed text-ink/80">
                      {item.copy}
                    </p>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-ink/60">
                      <span>Concept draft</span>
                      <span>00{index + 1}</span>
                    </div>
                  </article>
                </NeonFrame>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section
        id="spectrum"
        className="relative z-10 overflow-hidden bg-ink px-6 py-24 text-bone md:px-16 lg:px-24"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -90px 0px' }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: 0.8 }}
          className="mx-auto flex max-w-5xl flex-col gap-16"
        >
          <div className="flex flex-col gap-4">
            <span className="text-xs font-display uppercase tracking-[0.4em] text-neon-pink">
              Chromatic frequency spectrum
            </span>
            <h2 className="text-balance font-display text-4xl md:text-5xl">
              Signal decoding grid
            </h2>
            <p className="max-w-3xl text-pretty text-bone/70">
              Spin the dial through the dorksense spectrum. Each stripe pulses
              with a ritual, a manifesto, a mood. Soft gradients clash with hard
              edges, data charts melt into graffiti. Stay for the afterimage.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                label: 'Pulsewave',
                description: 'Chromatic beats at 132 BPM. Built for nocturnal city rides.',
                colors: ['bg-neon-pink', 'bg-neon-orange', 'bg-neon-lime'],
              },
              {
                label: 'Static bloom',
                description: 'AI-distorted botanicals breathing in neon fog.',
                colors: ['bg-neon-cyan', 'bg-neon-pink', 'bg-neon-lime'],
              },
              {
                label: 'Brutal circus',
                description: 'Concrete, chrome, circus typography. Loud on purpose.',
                colors: ['bg-neon-orange', 'bg-neon-pink', 'bg-bone'],
              },
              {
                label: 'Ghost signal',
                description: 'Haunting sine waves crossfaded with analog tape hiss.',
                colors: ['bg-neon-cyan', 'bg-ink', 'bg-neon-pink'],
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className="relative overflow-hidden border-4 border-bone/80 bg-ink shadow-[8px_8px_0_0_rgba(255,255,255,0.08)]"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px 0px' }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
              >
                <div className="flex h-3">
                  {item.colors.map((color, colorIndex) => (
                    <div key={colorIndex} className={`${color} flex-1`} />
                  ))}
                </div>
                <div className="flex flex-col gap-3 p-6">
                  <h3 className="font-display text-2xl uppercase tracking-[0.2em]">
                    {item.label}
                  </h3>
                  <p className="text-sm text-bone/70">{item.description}</p>
                  <div className="text-xs uppercase tracking-[0.3em] text-bone/40">
                    freq. {index + 1}
                  </div>
                </div>
                <motion.div
                  className="absolute inset-0 border-2 border-dashed border-bone/40"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section
        id="rituals"
        className="relative z-10 overflow-hidden px-6 py-24 md:px-16 lg:px-24"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '0px 0px -120px 0px' }}
          transition={{ duration: 0.7, ease: BRUTAL_EASE }}
          className="mx-auto flex max-w-6xl flex-col gap-16"
        >
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <NeonFrame hue="orange">
              <div className="flex flex-col gap-6">
                <span className="font-display text-xs uppercase tracking-[0.4em] text-ink/60">
                  Rituals // participation rules
                </span>
                <h2 className="text-balance font-display text-4xl text-ink md:text-5xl">
                  The misfit manifesto
                </h2>
                <ul className="grid gap-4 text-sm leading-relaxed text-ink">
                  {[
                    'Celebrate contradictions. Opposite ideas can coexist and high-five.',
                    'Build with your hands, destroy with your imagination, remix with heart.',
                    'Never trust default settings. Hack them, rewire them, animate them.',
                    'Share the weird openly. Secret knowledge belongs in circular broadcasts.',
                  ].map((rule) => (
                    <li
                      key={rule}
                      className="flex items-start gap-4 border-2 border-ink bg-neon-pink/40 px-4 py-3 shadow-brutal"
                    >
                      <span className="mt-1 inline-flex h-3 w-3 bg-ink" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </NeonFrame>
            <motion.div
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px 0px' }}
            >
              <NeonFrame hue="cyan">
                <div className="flex flex-col gap-6">
                  <span className="font-display text-xs uppercase tracking-[0.4em] text-ink/60">
                    Upcoming interventions
                  </span>
                  <div className="grid gap-4 text-sm text-ink">
                    {[
                      { name: 'Radio glitch salon', date: 'march 18', type: 'hybrid' },
                      { name: 'Concrete rave', date: 'april 02', type: 'irl' },
                      { name: 'Data garden seance', date: 'may 28', type: 'remote' },
                    ].map((event) => (
                      <div
                        key={event.name}
                        className="flex items-center justify-between border-2 border-ink bg-neon-lime px-4 py-3 shadow-brutal"
                      >
                        <div>
                          <p className="font-display uppercase tracking-[0.2em]">
                            {event.name}
                          </p>
                          <p className="text-xs uppercase tracking-[0.3em] text-ink/60">
                            {event.type}
                          </p>
                        </div>
                        <span className="font-display text-xl uppercase">
                          {event.date}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </NeonFrame>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px 0px' }}
            transition={{ duration: 0.8, ease: BRUTAL_EASE }}
            className="relative overflow-hidden border-4 border-ink bg-bone p-10 shadow-brutal"
          >
            <div className="absolute inset-0 bg-noise opacity-30" aria-hidden />
            <div className="relative z-10 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div className="flex flex-col gap-3 font-display uppercase tracking-[0.35em] text-ink">
                <span className="text-sm">Transmission portal</span>
                <span className="text-3xl md:text-4xl">Join the interverse</span>
              </div>
              <div className="flex flex-col gap-4 text-sm text-ink">
                <p>
                  Translate your ideas into visual static inside the dorksense lab.
                  Submit audio, visuals, rituals, or pure data. If it hums, we
                  broadcast it.
                </p>
                <Link
                  href="mailto:signal@dorksense.studio?subject=Transmission%20Offerings"
                  className="brutal-link bg-neon-pink text-ink shadow-brutal hover:bg-neon-cyan"
                >
                  Send a transmission
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <footer className="relative z-10 overflow-hidden border-t-4 border-ink bg-ink px-6 py-16 text-bone md:px-16 lg:px-24">
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-3">
              <span className="font-display text-xs uppercase tracking-[0.35em] text-neon-cyan">
                Dorksense HQ
              </span>
              <h3 className="font-display text-4xl uppercase tracking-[0.3em]">
                Stay electric
              </h3>
            </div>
            <div className="flex gap-3">
              <Link
                href="#dispatch"
                className="brutal-link border-bone bg-neon-orange text-ink hover:bg-neon-pink"
              >
                Dispatch
              </Link>
              <Link
                href="#blueprints"
                className="brutal-link border-bone bg-neon-lime text-ink hover:bg-neon-cyan"
              >
                Blueprints
              </Link>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-4 text-sm text-bone/70">
              <p>
                Crafted with unapologetic color clashes, brutal geometry, and a
                reverence for the odd. dorksense transmits bi-weekly from a
                retrofitted warehouse glowing in ultraviolet.
              </p>
              <p>
                We celebrate the creative misfits, the glitch poets, the makers who
                color outside the blueprint. Long live the lovers of slow data and
                high voltage dreams.
              </p>
            </div>
            <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.3em] text-bone/50">
              <span>© {new Date().getFullYear()} dorksense studio</span>
              <span>All weird rites reserved</span>
              <span>Broadcasting from secret coordinates</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
