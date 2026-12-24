import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { servicesData } from '../data';

import type { Service } from '../types';

interface ServicesPageProps {
  onBack: () => void;
  onNavigateToContact?: () => void;
  onSelectService?: (service: Service) => void;
}

export default function ServicesPage({ onBack, onNavigateToContact, onSelectService }: ServicesPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.service-reveal', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const services = servicesData;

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
          Our Services
        </span>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto">
        <h1 className="service-reveal font-display font-normal tracking-tight text-5xl sm:text-7xl md:text-8xl text-white leading-[0.9] mb-8">
          What can we create for you?
        </h1>
        <p className="service-reveal font-sans text-lg sm:text-xl text-gray-300 max-w-2xl mb-20 leading-relaxed">
          The right solution starts with understanding the challenge. We offer creative, strategic and technical services designed to help you move forward with confidence.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((service, i) => (
            <div
              key={i}
              onClick={() => onSelectService?.(service)}
              className="service-reveal lime-card bg-white/[0.03] rounded-[2rem] p-8 sm:p-10 border border-white/10 hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-[#6ee05a]/40"
            >
              <div className="w-12 h-12 rounded-full bg-[#6ee05a]/10 flex items-center justify-center mb-6">
                <span className="font-display text-[#6ee05a] text-xl">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-display font-normal tracking-tight text-2xl text-white mb-4">{service.title}</h3>
              <p className="font-sans text-gray-400 leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mb-24">
          <h2 className="service-reveal font-display font-normal tracking-tight text-3xl sm:text-4xl text-white mb-12">How we work.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Understand', description: 'We get to know your business, your goals and the people you want to reach, and establish what success should look like.' },
              { step: '02', title: 'Plan', description: 'We define the direction, agree on priorities and develop a clear scope for the work.' },
              { step: '03', title: 'Create', description: 'We bring the agreed solution to life, combining creative thinking with practical execution and iterative feedback.' },
              { step: '04', title: 'Deliver', description: 'We review the finished work, prepare it for launch or handover and make sure the agreed deliverables are ready for use.' },
            ].map((item, i) => (
              <div key={i} className="service-reveal">
                <span className="font-mono text-xs text-[#6ee05a] font-bold tracking-widest">{item.step}</span>
                <h3 className="font-display font-normal tracking-tight text-xl text-white mt-2 mb-3">{item.title}</h3>
                <p className="font-sans text-sm text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="service-reveal bg-[#0f0f11] border border-white/10 rounded-[2.5rem] p-8 sm:p-12 md:p-16 text-center">
          <p className="font-mono text-xs text-[#6ee05a] uppercase tracking-widest mb-4">Need more than one service?</p>
          <h2 className="font-display text-3xl sm:text-5xl text-white mb-6">Let’s look at the bigger picture.</h2>
          <p className="font-sans text-white/80 max-w-xl mx-auto mb-8 leading-relaxed">
            Sometimes a project involves several connected needs. We can help you explore how the different elements fit together and develop a joined-up approach to your project.
          </p>
          <button
            onClick={onNavigateToContact}
            className="inline-flex items-center gap-3 lime-grad font-display font-semibold py-4 px-10 rounded-full hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <span>Discuss Your Project</span>
            <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
