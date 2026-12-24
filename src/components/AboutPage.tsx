import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import founderImg from '../assets/founder.jpeg';
import cofounderImg from '../assets/Cofounder.jpeg';
import qMarkImg from '../assets/Q.webp';

interface AboutPageProps {
  onBack: () => void;
  onNavigateToContact?: () => void;
}

export default function AboutPage({ onBack, onNavigateToContact }: AboutPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const values = [
    {
      title: 'Curiosity',
      description: 'We like asking questions, challenging assumptions and exploring different ways to approach a problem.',
    },
    {
      title: 'Thoughtful Creativity',
      description: 'We believe creative decisions should have a reason behind them. The strongest ideas balance originality with relevance.',
    },
    {
      title: 'Collaboration',
      description: 'Good work benefits from open conversations, shared understanding and the willingness to explore ideas together.',
    },
    {
      title: 'Attention to Detail',
      description: "The smallest interactions can shape someone's experience of a brand or product. We pay attention to how the pieces work together.",
    },
    {
      title: 'Practical Thinking',
      description: 'An idea becomes more valuable when people can use it. We consider how our work will function beyond the presentation.',
    },
  ];

  const disciplines = [
    { title: 'Creative Thinking', description: 'Brand, design, and story that make people care.' },
    { title: 'Engineering', description: 'Products and platforms built to work, scale, and last.' },
    { title: 'Business Strategy', description: 'Clear direction, priorities, and practical next steps.' },
  ];

  return (
    <div ref={containerRef} className="w-full pt-32 pb-24 px-6 sm:px-12 md:px-16 min-h-screen">
      {/* Header */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-16 border-b border-white/10 pb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-[#6ee05a] hover:text-white transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Return Home</span>
        </button>
        <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
          About Us
        </span>
      </div>

      {/* Main Heading */}
      <div className="max-w-6xl mx-auto">
        <h1 className="about-reveal font-display font-normal tracking-tight text-5xl sm:text-7xl md:text-8xl text-white leading-[0.9] mb-16">
          We like ideas that make people curious.
        </h1>

        {/* Narrative — strategy, design and technology */}
        <div className="about-reveal grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div>
            <p className="font-sans text-lg sm:text-xl text-gray-300 leading-relaxed">
              The kind that begin with a conversation and grow into something worth building.
              At QOLAB, we work across strategy, design and technology to help businesses
              explore those possibilities and bring them to life.
            </p>
          </div>
          <div>
            <p className="font-sans text-lg sm:text-xl text-gray-300 leading-relaxed">
              We believe good creative work starts with understanding people — the people behind
              the business, the people the business wants to reach, and the people who will use
              what we create.
            </p>
          </div>
        </div>

        {/* One practice strip — replaces unverified stats (F3) */}
        <div className="about-reveal py-12 border-y border-white/10 mb-24">
          <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-[#6ee05a] mb-8">
            One practice, three disciplines
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {disciplines.map((discipline, i) => (
              <div key={i}>
                <div className="font-display font-normal tracking-tight text-2xl sm:text-3xl text-white mb-2">{discipline.title}</div>
                <div className="font-sans text-sm text-gray-400 leading-relaxed">{discipline.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-24">
          <h2 className="about-reveal font-display font-normal tracking-tight text-3xl sm:text-4xl text-white mb-12">What matters to us.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div key={i} className="about-reveal lime-card bg-white/[0.03] rounded-[2rem] p-8 sm:p-10 border border-white/10">
                <h3 className="font-display font-normal tracking-tight text-2xl text-white mb-4">{value.title}</h3>
                <p className="font-sans text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Approach */}
        <div className="about-reveal bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 sm:p-12 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-[#6ee05a] mb-4">Our Approach</p>
            <h2 className="font-display font-normal tracking-tight text-3xl sm:text-4xl text-white leading-tight mb-6">
              We want to understand what you’re building.
            </h2>
            <p className="font-sans text-gray-300 leading-relaxed mb-4">
              Before we start designing, developing or planning, we want to understand the business
              behind the brief. Who are you trying to reach? What do you want people to experience?
              What would make this project successful?
            </p>
            <p className="font-sans text-gray-300 leading-relaxed">
              Those conversations help us make better decisions throughout the work. We want the
              finished result to feel considered, coherent and useful.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center">
              <div className="absolute inset-4 rounded-full bg-[#6ee05a]/15 blur-3xl pointer-events-none" />
              <img
                src={qMarkImg}
                alt="Qolab Mark"
                className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)] select-none pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Team / story (D3 — facts pending F3/F4 confirmation) */}
        <div className="mb-24">
          <h2 className="about-reveal font-display font-normal tracking-tight text-3xl sm:text-4xl text-white mb-12">The team.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="about-reveal flex gap-4">
              <div className="w-1/2 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-md relative group">
                <img src={founderImg} alt="Ekemini Akpan - Founder" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
                  <span className="text-white text-sm sm:text-base font-semibold leading-tight">Ekemini Akpan</span>
                  <span className="text-[#6ee05a] text-xs font-medium mt-0.5">Founder</span>
                </div>
              </div>
              <div className="w-1/2 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-md relative mt-8 group">
                <img src={cofounderImg} alt="Simona Fyn - Co-founder" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
                  <span className="text-white text-sm sm:text-base font-semibold leading-tight">Simona Fyn</span>
                  <span className="text-[#6ee05a] text-xs font-medium mt-0.5">Co-founder</span>
                </div>
              </div>
            </div>
            <div className="about-reveal flex flex-col justify-center">
              <p className="font-sans text-gray-400 text-base sm:text-lg leading-relaxed">
                A Nigeria- and UK-based creative collective, founded in 2024. Strategists,
                designers, engineers, and marketers working as one team — fully aligned
                with your goals, designing with craft and engineering with rigor.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="about-reveal bg-[#0f0f11] border border-white/10 rounded-[2.5rem] p-8 sm:p-12 md:p-16 text-center">
          <h2 className="font-display font-normal tracking-tight text-3xl sm:text-5xl text-white mb-6">Enough about us. What are you working on?</h2>
          <p className="font-sans text-white/80 max-w-lg mx-auto mb-8">
            Bring the question. Bring the ambition. Bring the unfinished idea. Let's see what it could become.
          </p>
          <button
            onClick={onNavigateToContact}
            className="inline-flex items-center gap-3 lime-grad font-display font-semibold py-4 px-10 rounded-full hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
