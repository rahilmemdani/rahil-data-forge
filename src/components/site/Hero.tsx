import { ArrowRight, Download } from 'lucide-react';
import { profile } from '@/data/site';
import { trackEvent } from '@/lib/analytics';
import { Hl, SpinBadge, Typewriter, delay } from './bits';

/* What the first highlighted line cycles through, all from real work. Keep each to about 14 characters so it fits on a phone. */
const BUILDS = ['SaaS platforms', 'AI agents', 'real-time APIs', 'cloud apps'] as const;

const Hero = () => (
  <section id="top" aria-label="Introduction" className="screen bg-paper">
    <div className="wrap grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-6">
      <div>
        <div className="reveal flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-[1.6rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2rem]">Hey, I’m Rahil.</p>
          <span className="sticker -rotate-3 bg-yellow text-ink">Perth, WA</span>
        </div>

        <h1 className="display mt-4 text-[clamp(2.7rem,7.4vw,5.4rem)] leading-[0.98]">
          <span className="sr-only">I build SaaS platforms, AI agents, real-time APIs, cloud apps, data pipelines and secure systems</span>
          <span aria-hidden="true">
            <span className="reveal block">I build</span>
            <span className="reveal mt-1 block" style={delay(0.08)}>
              <Hl color="var(--orange)" delay={0.35}>
                <span className="text-white">
                  <Typewriter words={BUILDS} />
                </span>
              </Hl>
            </span>
            <span className="reveal mt-1 block" style={delay(0.16)}>
              <Hl color="var(--yellow)" delay={0.55}>
                data pipelines
              </Hl>
            </span>
            <span className="reveal mt-1 block" style={delay(0.24)}>
              <Hl color="var(--blue)" delay={0.75}>
                <span className="text-white">&amp; secure systems</span>
              </Hl>
            </span>
          </span>
        </h1>

        <p className="reveal mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink-soft" style={delay(0.3)}>
          Co-founder of Basecase Tech. Five years building platforms for 2M+ users, now building calm, dependable software for
          growing businesses from Perth.
        </p>

        <div className="reveal mt-7 flex flex-wrap gap-3" style={delay(0.38)}>
          <a href="#work" className="btn-blue">
            View my work <ArrowRight size={16} />
          </a>
          <a
            href={profile.resume}
            download
            onClick={() => trackEvent({ action: 'download_resume', category: 'engagement', label: 'Hero' })}
            className="btn-outline"
          >
            Download CV <Download size={16} />
          </a>
        </div>
      </div>

      {/*
        Portrait, sticker style: a die-cut cutout (white outline baked into the
        file) standing in a blue arch, head breaking out over a yellow sun,
        with ink doodles that match the line illustrations elsewhere.
      */}
      <div className="reveal relative mx-auto aspect-[5/6] w-full max-w-[19rem] sm:max-w-[23rem] md:max-w-[28rem]" style={delay(0.2)}>
        <span aria-hidden="true" className="absolute left-[28%] top-0 aspect-square w-[50%] rounded-full bg-yellow" />
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-[6%] right-[4%] top-[27%] translate-x-2.5 translate-y-2.5 rounded-t-full border-[2.5px] border-ink"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-[6%] right-[4%] top-[27%] rounded-t-full bg-blue bg-[radial-gradient(rgba(255,255,255,0.22)_1.2px,transparent_1.3px)] bg-[length:16px_16px]"
        />

        <img
          src="/photos/rahil-cutout.webp"
          alt="Rahil Memdani in a navy blazer and white shirt, smiling"
          className="absolute bottom-0 left-1/2 h-[95%] w-auto max-w-none -translate-x-1/2"
          width={748}
          height={876}
          fetchPriority="high"
          decoding="async"
        />

        {/* Ink pop lines by the head, and a small orange spark */}
        <svg aria-hidden="true" viewBox="0 0 60 60" className="absolute left-[10%] top-[4%] w-[13%] text-ink" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
          <path d="M44 40 L22 26" />
          <path d="M42 22 L30 6" />
          <path d="M40 52 L12 50" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 40 40" className="absolute right-[6%] top-[6%] w-[9%] text-orange" fill="currentColor">
          <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0 Z" />
        </svg>

        <SpinBadge
          text="co-founder • basecase tech • perth • "
          className="absolute -right-1 top-[30%] h-20 w-20 border-2 border-ink bg-white text-ink sm:h-24 sm:w-24 md:-right-3 md:h-28 md:w-28"
        >
          {/* Basecase Tech mark: ( ■ ) */}
          <svg viewBox="0 0 56 32" className="w-9 md:w-11" aria-hidden="true">
            <path d="M11 3 Q2 16 11 29 M45 3 Q54 16 45 29" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="21" y="9.5" width="14" height="14" rx="1.5" fill="var(--blue)" />
          </svg>
        </SpinBadge>
        <span className="sticker absolute bottom-[9%] -left-1 -rotate-6 border-2 border-ink bg-white text-ink md:-left-4">
          Open for projects
        </span>
      </div>
    </div>
  </section>
);

export default Hero;
