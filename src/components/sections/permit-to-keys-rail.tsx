import React from 'react';
import { siteContent, ProcessStep } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { FileSearch, DollarSign, Stamp, Hammer, Key, Pin } from 'lucide-react';

export const PermitToKeysRail: React.FC = () => {
  const processData = siteContent?.process;
  const steps = processData?.steps ?? [];

  // Icon mapping loader
  const renderIcon = (iconName: string) => {
    const cls = "w-6 h-6 text-[#D36B3D]";
    switch (iconName) {
      case 'FileSearch': return <FileSearch className={cls} />;
      case 'DollarSign': return <DollarSign className={cls} />;
      case 'Stamp': return <Stamp className={cls} />;
      case 'Hammer': return <Hammer className={cls} />;
      case 'Key': return <Key className={cls} />;
      default: return <Hammer className={cls} />;
    }
  };

  return (
    <section id="process" className="py-20 md:py-28" style={{ backgroundColor: '#F6F2EC' }}>
      
      {/* Sticky estimated timeframe indicator as required by the design plan */}
      <div className="bg-[#5E7264] text-white py-3 text-center sticky top-0 z-30 shadow-xs border-b border-[#2C2620]/20 backdrop-blur-md bg-opacity-95">
        <p className="text-xs font-mono uppercase tracking-widest font-bold flex items-center justify-center gap-2">
          <Pin className="w-3.5 h-3.5 animate-bounce" />
          <span>{processData?.durationLabel ?? 'Typical timeline: 6–9 months total'}</span>
        </p>
      </div>

      <div className={`${designSystem.spacing.containerMax} mt-12`}>
        
        {/* Header Block */}
        <div className="max-w-3xl mb-20 text-left">
          <span className="text-xs uppercase font-mono tracking-widest text-[#D36B3D] font-bold block mb-3">
            [ Phase Rail & Deployment ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#2C2620] mb-4">
            {processData?.title ?? 'From Permit to Keys'}
          </h2>
          <p className="text-base text-[#2C2620]/80">
            {processData?.subtitle ?? 'We handle the entire complex process: design, fire protection reviews, city filings, and quiet, neighbor-friendly yard fabrication.'}
          </p>
        </div>

        {/* 
          DESKTOP: Horizontal zig-zag process rail.
          Steps 1, 3, 5 top. Steps 2, 4 lower. Linked with connecting styled indicator line.
        */}
        <div className="hidden lg:grid grid-cols-5 gap-6 relative mb-16">
          
          {/* Connector Graphic Line passing through */}
          <div className="absolute top-[35%] left-[8%] right-[8%] h-[2px] border-t-2 border-dashed border-[#D36B3D]/30 -z-0"></div>

          {steps.map((step: ProcessStep, index: number) => {
            const isOffset = index % 2 === 1; // 2nd and 4th offset downward
            return (
              <div 
                key={index} 
                className={`relative bg-[#FAFAF9] rounded-2xl border border-[#E8DFD3] p-6 shadow-xs flex flex-col justify-between h-[280px] z-10 transition-transform duration-300 hover:-translate-y-2 hover:border-[#D36B3D] ${
                  isOffset ? 'translate-y-10' : ''
                }`}
              >
                {/* Header labels */}
                <div className="flex justify-between items-start">
                  <span className="text-stone-400 font-mono text-[10px]">
                    PHASE {step.number}
                  </span>
                  <span className="bg-[#D36B3D]/10 text-[#D36B3D] font-mono text-[10px] px-2.5 py-0.5 rounded font-bold">
                    {step.duration}
                  </span>
                </div>

                <div className="my-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E8DFD3] flex items-center justify-center mb-3 shadow-xs">
                    {renderIcon(step.icon)}
                  </div>
                  <h4 className="font-display font-bold text-[#2C2620] text-base leading-tight mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#2C2620]/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Right Rail Info equivalent: what homeowner does inside this step */}
                <div className="pt-3 border-t border-[#E8DFD3]/80">
                  <p className="text-[10px] font-mono text-[#5E7264] uppercase font-bold">Your Action:</p>
                  <p className="text-[11px] text-[#2C2620]/90 leading-tight italic mt-0.5">
                    {step.homeownerInvolvement}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE TIMELINE VIEW */}
        <div className="block lg:hidden space-y-6 mb-12">
          {steps.map((step: ProcessStep, index: number) => (
            <div 
              key={index}
              className="bg-[#FAFAF9] rounded-2xl border border-[#E8DFD3] p-5 relative"
            >
              <div className="absolute top-4 right-4 bg-[#D36B3D]/15 text-[#D36B3D] font-mono text-[10px] px-2 py-0.5 rounded-sm font-bold">
                {step.duration}
              </div>

              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#F6F2EC] flex items-center justify-center border border-[#E8DFD3]">
                  {renderIcon(step.icon)}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-stone-400 block uppercase">
                    Phase {step.number}
                  </span>
                  <h4 className="font-display font-bold text-[#2C2620] text-sm">
                    {step.title}
                  </h4>
                </div>
              </div>

              <p className="text-xs text-[#2C2620]/80 leading-relaxed mb-4">
                {step.description}
              </p>

              <div className="p-3 bg-white rounded border border-[#E8DFD3]/70">
                <span className="text-[9px] font-mono text-[#5E7264] uppercase block">
                  Homeowner Task at this phase
                </span>
                <p className="text-xs text-[#2C2620]/90 italic font-medium">
                  {step.homeownerInvolvement}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Small explanation box clarifying neighbor cooperation */}
        <div className="bg-[#FAFAF9] border border-[#E8DFD3] rounded-2xl p-6 md:p-8 mt-16 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6 shadow-2xs">
          <div className="flex-shrink-0 w-12 h-12 bg-[#5E7264]/10 rounded-full flex items-center justify-center text-[#5E7264]">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-display font-bold text-[#2C2620] text-lg mb-1">
              Neighbor-First Project Etiquette
            </h4>
            <p className="text-xs md:text-sm text-[#2C2620]/80 leading-relaxed">
              We proactively reach out to adjoining properties to review sightline privacy configurations early. During active crane drops or excavation, we supply clear schedule warnings. No high pressure, just transparent and reliable Sonoma community standards.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
