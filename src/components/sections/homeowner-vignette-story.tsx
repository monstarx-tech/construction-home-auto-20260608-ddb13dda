import React from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Quote, Flame, Heart, TrendingUp } from 'lucide-react';

export const HomeownerVignetteStory: React.FC = () => {
  const proof = siteContent?.proof;
  const metrics = proof?.metrics ?? [];
  const narrative = proof?.narrative;

  return (
    <section id="story" className="py-20 md:py-28" style={{ backgroundColor: '#FAF8F5' }}>
      <div className={designSystem.spacing.containerMax}>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Before & After visual vertical stack (Split Narrative style) */}
          <div className="lg:col-span-6 space-y-6">
            
            <span className="text-xs uppercase font-mono tracking-widest text-[#5E7264] font-bold block mb-2">
              [ Case Vignette transformation ]
            </span>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#2C2620] mb-6">
              {proof?.title ?? 'A Fire-Season Safe Haven'}
            </h2>

            {/* Before / After framed grid block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Before state with corner markup */}
              <div className="relative rounded-xl overflow-hidden border border-[#E8DFD3] shadow-xs group bg-[#FAFAF9]">
                <span className="absolute top-2 left-2 bg-[#2C2620]/90 text-white font-mono text-[9px] uppercase px-2 py-1 rounded tracking-widest z-10">
                   BEFORE: Vulnerable Shed
                </span>
                <img 
                  src={proof?.beforeImage} 
                  alt="Backyard before ADU with a drafty wooden shed structure" 
                  className="w-full h-64 object-cover filter saturate-[0.7] brightness-90 group-hover:scale-102 transition-transform duration-500"
                />
                <div className="p-3 bg-white">
                  <p className="text-[11px] text-[#2C2620]/80 font-mono">
                     Tinderbox dry wood shed • 0% physical fire protection
                  </p>
                </div>
              </div>

              {/* After state with corner markup */}
              <div className="relative rounded-xl overflow-hidden border border-[#D36B3D] shadow-xs group bg-[#FAFAF9]">
                <span className="absolute top-2 left-2 bg-[#D36B3D] text-white font-mono text-[9px] uppercase px-2 py-1 rounded tracking-widest z-10">
                   AFTER READY: Guest Suite 320
                </span>
                <img 
                  src={proof?.afterImage} 
                  alt="Backyard with beautiful newly built safe Emberline backyard suite" 
                  className="w-full h-64 object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="p-3 bg-[#FAF8F5]">
                  <p className="text-[11px] text-[#D36B3D] font-mono font-bold">
                     Fiber cement cladding + backup HEPA filter integration
                  </p>
                </div>
              </div>

            </div>

            {/* Diagram line style decorative marker */}
            <div className="p-4 rounded-xl border border-dashed border-[#D36B3D]/40 bg-[#F6F2EC] flex items-start gap-3">
              <Flame className="w-5 h-5 text-[#D36B3D] flex-shrink-0 mt-0.5" />
              <div className="text-xs text-[#2C2620]/80 leading-relaxed font-mono">
                <span className="font-bold text-[#D36B3D]">WUI Fireproof Class-A Envelope Applied:</span> Complete assembly meets strict standards of California pre-permitted code compliance.
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: The complete story details and pull-quote */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <div>
                <p className="text-xs uppercase font-mono tracking-wider text-[#D36B3D] font-bold mb-1">
                   Case Backdrop
                </p>
                <h4 className="font-display font-semibold text-lg text-[#2C2620] mb-2">
                   Their Backyard Challenge
                </h4>
                <p className="text-sm text-[#2C2620]/80 leading-relaxed">
                  {narrative?.backyard}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase font-mono tracking-wider text-[#D36B3D] font-bold mb-1">
                   Homeowner Motivation
                </p>
                <h4 className="font-display font-semibold text-lg text-[#2C2620] mb-2">
                   Their True &ldquo;Why&rdquo;
                </h4>
                <p className="text-sm text-[#2C2620]/80 leading-relaxed">
                  {narrative?.why}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase font-mono tracking-wider text-[#D36B3D] font-bold mb-1">
                   The Result
                </p>
                <h4 className="font-display font-semibold text-lg text-[#2C2620] mb-2">
                   Their Peace of Mind Outcome
                </h4>
                <p className="text-sm text-[#2C2620]/80 leading-relaxed">
                  {narrative?.outcome}
                </p>
              </div>

            </div>

            {/* Styled Pull-Quote from site Content */}
            <div className="relative bg-[#FAFAF9] border border-[#E8DFD3] rounded-2xl p-6 mt-8 shadow-xs">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-[#D36B3D]/10" />
              <blockquote className="text-base text-[#2C2620] italic font-display font-medium leading-relaxed">
                &ldquo;{narrative?.quote}&rdquo;
              </blockquote>
              <cite className="block text-xs font-mono text-[#5E7264] mt-3 not-italic font-bold">
                — {narrative?.author}
              </cite>
            </div>

            {/* Metrics Row below as specified by structural brief */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#E8DFD3]">
              {metrics.map((metric, i) => (
                <div key={i} className="text-center md:text-left">
                  <span className="block text-3xl font-display font-bold text-[#D36B3D]">
                    {metric.value}
                  </span>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#5E7264] mt-1 font-bold">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
