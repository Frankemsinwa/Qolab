import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { Service } from '../types';
import { servicesData } from '../data';
import QolabLogo from './QolabLogo';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
  onNavigateToContact?: () => void;
}

const getRelatedServices = (currentId: string): { title: string; desc: string }[] =>
  servicesData.filter((s) => s.id !== currentId).slice(0, 4).map((s) => ({ title: s.title, desc: s.description }));

const SERVICE_CONTENT: Record<string, { overview: string[]; process: { phase: string; desc: string }[]; ctaHeading: string; ctaSub: string; ctaLabel: string }> = {
  'brand-identity-design': {
    overview: [
      'Brand Strategy & Positioning — exploring your business, audience, competitors and ambitions to establish a clear foundation',
      'Visual Identity — logos, colour palettes, typography and art direction that make your business recognisable',
      'Brand Guidelines — practical guidelines that help you maintain consistency across communications and materials',
      'Naming & Messaging — developing the words that introduce your business, explain your offer and express your personality',
      'Brand Applications — applying your identity across digital platforms, social media, presentations, packaging and print',
      'Design Reviews — reviewing how your identity is applied to maintain a consistent visual experience as you grow',
    ],
    process: [
      { phase: 'Discover', desc: 'We begin by understanding your business, audience, ambitions and the impression you want to create.' },
      { phase: 'Define & Design', desc: 'We establish the creative direction, explore visual concepts and develop the identity into a cohesive brand system.' },
      { phase: 'Refine & Deliver', desc: 'We refine the agreed designs and prepare the final assets and guidelines for use across your chosen touchpoints.' },
    ],
    ctaHeading: 'Ready to give your business a distinctive identity?',
    ctaSub: 'Tell us what you’re building and how you’d like people to experience your brand.',
    ctaLabel: "Let's Build Your Brand",
  },
  'web-app-development': {
    overview: [
      'Discovery & Requirements — exploring objectives, audience and technical requirements to define what the product needs to achieve',
      'User Experience Design — planning structure, navigation and interactions that help users find what they need',
      'User Interface Design — visual interfaces that reflect your brand and make the digital experience clear and engaging',
      'Development — building the agreed website or application, connecting design with everyday functionality',
      'Integrations — connecting relevant tools, platforms and third-party services to support your operations',
      'Testing & Launch — reviewing functionality, usability and performance across agreed devices for release',
    ],
    process: [
      { phase: 'Discover & Plan', desc: 'We understand your business goals, user needs and technical requirements.' },
      { phase: 'Design', desc: 'We develop the user journeys, page structures and visual interfaces.' },
      { phase: 'Build', desc: 'We turn the approved designs into a working product and integrate the required functionality.' },
      { phase: 'Test & Launch', desc: 'We review the experience, address issues and prepare the final product for launch.' },
    ],
    ctaHeading: 'Have a website or app in mind?',
    ctaSub: 'Tell us what you want to create, what you want it to do and who it’s for.',
    ctaLabel: 'Start Your Digital Project',
  },
  'ai-solutions-automation': {
    overview: [
      'Workflow Analysis — reviewing how your business operates and identifying processes that could be simplified',
      'Automation Strategy — prioritising opportunities and developing a practical plan for improving your workflows',
      'AI Integration — exploring and implementing appropriate AI tools to support agreed business activities',
      'Systems Integration — connecting relevant platforms and tools so information moves efficiently between systems',
      'Custom Automation — developing automated workflows tailored to your processes and requirements',
      'Testing & Optimisation — testing agreed solutions, reviewing performance and refining where necessary',
    ],
    process: [
      { phase: 'Understand', desc: 'We explore your existing processes and identify where time, effort or resources are being lost.' },
      { phase: 'Plan', desc: 'We recommend appropriate solutions and map out how the improved workflow should function.' },
      { phase: 'Build & Integrate', desc: 'We implement the agreed tools, automations and connections.' },
      { phase: 'Test & Refine', desc: 'We check that the workflows operate as intended and make necessary improvements.' },
    ],
    ctaHeading: 'Tell us what’s slowing you down.',
    ctaSub: 'From repetitive admin to disconnected systems, let’s explore how technology could make your working day easier.',
    ctaLabel: 'Explore AI & Automation',
  },
  'growth-strategy': {
    overview: [
      'Business & Market Analysis — examining your position, audience, market and existing activities to see what is working',
      'Brand Positioning & Messaging — clarifying your value proposition, audience and the messages that communicate your offer',
      'Marketing Strategy — developing marketing plans that align audience, channels, activities and resources with your goals',
      'Campaign Development & Execution — creating and implementing campaigns designed around specific goals and audience needs',
      'Growth Opportunities — identifying opportunities to strengthen your business and improve customer engagement',
      'Performance Measurement — establishing relevant measures, reviewing results and informing future decisions',
    ],
    process: [
      { phase: 'Analyse', desc: 'We examine your business, audience, market and current performance to understand the opportunities and challenges.' },
      { phase: 'Position & Plan', desc: 'We clarify your priorities, strengthen your messaging and develop a practical strategy around your goals.' },
      { phase: 'Execute & Review', desc: 'We implement agreed activities, monitor progress and use the results to guide improvements.' },
    ],
    ctaHeading: 'Ready to explore your next move?',
    ctaSub: 'Tell us where your business is today and what you’d like to achieve.',
    ctaLabel: "Let's Talk Strategy",
  },
};

const GENERIC_CONTENT = {
  overview: [
    'Discovery phase to understand your goals, audience, and constraints',
    'Strategic direction with clear priorities and milestones',
    'Iterative design with stakeholder reviews',
    'Build, integration, and quality assurance',
    'Launch support and post-launch optimisation',
    'A clear path for what comes next',
  ],
  process: [
    { phase: 'Discovery', desc: 'Deep dive into your business, users, and market to uncover the right opportunities.' },
    { phase: 'Creation', desc: 'Iterative design and engineering sprints with continuous feedback loops.' },
    { phase: 'Delivery', desc: 'Launch, measure, optimise — we stay engaged to ensure sustained results.' },
  ],
  ctaHeading: 'So, what’s the big idea?',
  ctaSub: 'Tell us what you’re imagining. Let’s explore what we can build together.',
  ctaLabel: "Let's Talk",
};

export default function ServiceDetail({ service, onBack, onNavigateToContact }: ServiceDetailProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const safeService: Service = (service && service.title && service.image)
    ? service
    : (servicesData.find(s => typeof service === 'string' && (s.id === service || s.title.includes(service))) || servicesData[0]);
  const content = SERVICE_CONTENT[safeService.id] ?? GENERIC_CONTENT;
  const relatedServices = getRelatedServices(safeService.id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.sd-hero-title', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
      gsap.from('.sd-hero-desc', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.4 });
      gsap.from('.sd-hero-meta', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 });
      gsap.from('.sd-section', { y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.8 });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="w-full min-h-screen bg-[#0a0d0c] text-gray-300">
      {/* Hero */}
      <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
        <img
          src={safeService.image}
          alt={safeService.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-6 left-6 md:top-10 md:left-10 z-20 flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white/20 transition-all font-sans"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        {/* Brand Logo - top right */}
        <div className="absolute top-6 right-6 md:top-10 md:right-10 z-20 bg-[#0f0f11] rounded-full px-5 py-2.5 border border-white/10 shadow-md">
          <QolabLogo className="w-20 md:w-24" />
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 z-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-sm text-white/50">{safeService.num}</span>
              <div className="w-12 h-[1px]" style={{ backgroundColor: '#6ee05a' }} />
            </div>
            <h1 className="sd-hero-title font-display font-normal tracking-tight text-4xl sm:text-5xl md:text-7xl text-white leading-[0.95]">
              {safeService.title}
            </h1>
            <p className="sd-hero-desc text-white/70 text-lg md:text-xl mt-6 max-w-2xl font-sans leading-relaxed">
              {safeService.description}
            </p>
            <div className="sd-hero-meta flex flex-wrap gap-6 mt-8">
              {['Strategy', 'Execution', 'Optimization'].map((tag) => (
                <span key={tag} className="text-xs font-semibold tracking-wider uppercase text-white/50 font-sans border border-white/10 px-4 py-2 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="sd-section w-full py-20 md:py-28 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 font-sans" style={{ color: '#6ee05a' }}>Overview</p>
            <h2 className="font-display font-normal tracking-tight text-3xl sm:text-4xl text-white leading-tight">
              What's included in<br />this service
            </h2>
          </div>
          <div className="space-y-6">
            {content.overview.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ backgroundColor: '#6ee05a15' }}>
                  <span className="text-xs font-bold font-mono" style={{ color: '#6ee05a' }}>{i + 1}</span>
                </div>
                <p className="text-gray-400 text-base font-sans leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="sd-section w-full py-20 md:py-28 px-6 md:px-12 lg:px-16 bg-white/[0.03]">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 font-sans" style={{ color: '#6ee05a' }}>Our Process</p>
          <h2 className="font-display font-normal tracking-tight text-3xl sm:text-4xl text-white leading-tight mb-16">
            How we deliver results
          </h2>
          <div className={`grid grid-cols-1 ${content.process.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'} gap-8`}>
            {content.process.map((step, i) => (
              <div key={i} className="lime-card bg-white/[0.03] rounded-[2rem] p-8 border border-white/10">
                <span className="font-mono text-xs font-bold" style={{ color: '#6ee05a' }}>Phase {String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display font-normal tracking-tight text-2xl text-white mt-3 mb-4">{step.phase}</h3>
                <p className="text-gray-400 text-sm font-sans leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="sd-section w-full py-20 md:py-28 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#3a863f] mb-4 font-sans">Related</p>
          <h2 className="font-display font-normal tracking-tight text-3xl sm:text-4xl text-white leading-tight mb-12">
            Explore more services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedServices.map((rel, i) => (
              <div key={i} className="group bg-white/[0.03] border border-white/10 rounded-[2rem] p-6 hover:border-[#6ee05a]/50 transition-colors duration-500 cursor-pointer">
                <h3 className="font-display font-normal tracking-tight text-xl text-white transition-colors">{rel.title}</h3>
                <p className="text-gray-400 text-sm mt-3 font-sans leading-relaxed transition-colors">{rel.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white transition-colors font-sans">
                  Learn more <ArrowUpRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sd-section w-full py-20 md:py-28 px-6 md:px-12 lg:px-16 bg-[#0f0f11] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-6 font-sans" style={{ color: '#6ee05a' }}>Ready to start?</p>
          <h2 className="font-display font-normal tracking-tight text-4xl sm:text-5xl md:text-6xl text-white leading-tight">
            {content.ctaHeading}
          </h2>
          <p className="font-sans text-gray-300 text-base sm:text-lg max-w-xl mx-auto mt-6 leading-relaxed">
            {content.ctaSub}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <button
              onClick={onNavigateToContact}
              className="bg-[#3a863f] hover:bg-[#2f6d33] text-white font-semibold py-4 px-10 rounded-full text-base transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg font-sans"
            >
              {content.ctaLabel}
            </button>
            <button
              onClick={onBack}
              className="border border-white/20 hover:border-white/40 text-white font-semibold py-4 px-10 rounded-full text-base transition-all duration-300 hover:bg-white/5 font-sans"
            >
              View All Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
