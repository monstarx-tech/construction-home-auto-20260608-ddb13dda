import React, { useState } from 'react';
import { siteContent, PlanningStep } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Ruler, Flame, EyeOff, MapPin, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const BackyardFitDiagramFlow: React.FC = () => {
  const planning = siteContent?.sitePlanning;
  const steps = planning?.steps ?? [];

  // Form State
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [aduGoal, setAduGoal] = useState('rental');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Accordion state for mobile context
  const [expandedStepIndex, setExpandedStepIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setExpandedStepIndex(expandedStepIndex === idx ? null : idx);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address || !name || !email) {
      alert("Please fill out all fields.");
      return;
    }
    setIsSubmitted(true);
  };

  // Helper to render lucide icon dynamically
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Ruler': return <Ruler className="w-5 h-5 text-[#D36B3D]" />;
      case 'Flame': return <Flame className="w-5 h-5 text-[#D36B3D]" />;
      case 'EyeOff': return <EyeOff className="w-5 h-5 text-[#D36B3D]" />;
      default: return <Ruler className="w-5 h-5 text-[#D36B3D]" />;
    }
  };

  return (
    <section id="fit-lines" className="py-20 md:py-28" style={{ backgroundColor: '#F6F2EC' }}>
      <div className={designSystem.spacing.containerMax}>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Steps flow & explanations */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-[#5E7264] font-bold block mb-3">
                [ Physics of Siting ]
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#2C2620] mb-4">
                {planning?.title ?? 'Backyard Fit & Climate Lines'}
              </h2>
              <p className="text-[#2C2620]/80 text-sm md:text-base leading-relaxed">
                {planning?.subtitle ?? 'We analyze constraints early so your design bypasses bureaucratic roadblocks and survives extreme weather. Here is our physical checklist.'}
              </p>
            </div>

            {/* Steps - Mobile Accordion view / Desktop full flow */}
            <div className="space-y-4">
              
              {/* DESKTOP VIEW - static stacked cards linked with thin lines */}
              <div className="hidden md:flex flex-col space-y-6 relative before:absolute before:left-8 before:top-8 before:bottom-8 before:w-[1px] before:border-l-2 before:border-dashed before:border-[#D36B3D]/30">
                {steps.map((step: PlanningStep, idx: number) => (
                  <div 
                    key={idx} 
                    className="relative ml-4 flex gap-6 bg-[#FAFAF9] p-6 rounded-xl border border-[#E8DFD3] transition-all hover:border-[#D36B3D]/50"
                  >
                    {/* Circle icon label with corner label effect */}
                    <div className="absolute top-2 right-2 font-mono text-[9px] text-[#5E7264] tracking-widest uppercase">
                       MAPPED OK ✓
                    </div>

                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E8DFD3] flex items-center justify-center relative z-10 shadow-sm">
                      {renderIcon(step.icon)}
                      <span className="absolute -top-1 -right-1 bg-[#2C2620] text-[#F6F2EC] text-[8px] font-mono h-4 w-4 rounded-full flex items-center justify-center font-bold">
                        {step.number}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-[#2C2620] mb-2 font-display">
                        {step.title}
                      </h4>
                      <p className="text-sm text-[#2C2620]/85 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* MOBILE ACCORDION VIEW - collapsible items for space saving */}
              <div className="block md:hidden space-y-3">
                {steps.map((step: PlanningStep, idx: number) => {
                  const isOpen = expandedStepIndex === idx;
                  return (
                    <div 
                      key={idx}
                      className="bg-[#FAFAF9] rounded-xl border border-[#E8DFD3] overflow-hidden"
                    >
                      <button
                        onClick={() => toggleAccordion(idx)}
                        className="w-full p-4 flex justify-between items-center text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="bg-[#D36B3D]/10 text-[#D36B3D] text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                            {step.number}
                          </span>
                          <span className="text-sm font-bold text-[#2C2620] font-display">
                            {step.title}
                          </span>
                        </div>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-[#5E7264]" /> : <ChevronDown className="w-4 h-4 text-[#5E7264]" />}
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-5 pt-1 border-t border-[#E8DFD3]/60 text-xs text-[#2C2620]/80 leading-relaxed">
                          <div className="flex items-center gap-2 mb-2 text-[#D36B3D] font-mono text-[10px]">
                            {renderIcon(step.icon)}
                            <span>Core Environmental Rule</span>
                          </div>
                          {step.description}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: Taller Diagram Graphic & embedded Fit Check Lead Capture */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Visual Hook Site Plan Diagram with overlays */}
            <div className="relative rounded-2xl overflow-hidden border border-[#D36B3D]/30 shadow-md bg-stone-300">
              <img 
                src="https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=900" 
                alt="Backyard site master blueprint diagram" 
                className="w-full h-[280px] sm:h-[350px] object-cover filter brightness-[0.85] contrast-[1.05]"
              />

              {/* Graphical markups layered on top */}
              <div className="absolute inset-0 pointer-events-none p-4 flex flex-col justify-between font-mono">
                <div className="flex justify-between items-start">
                  <span className="bg-[#D36B3D]/95 text-white text-[9px] uppercase px-2 py-1 rounded">
                    FIRE AREA BOUNDARY [WUI SHIELD]
                  </span>
                  <span className="bg-[#2C2620]/90 text-white text-[9px] uppercase px-2 py-1 rounded">
                    SLOPE LIMIT: 12%
                  </span>
                </div>

                {/* Drawn architectural line style marks */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] text-[#F6F2EC] bg-black/70 p-2.5 rounded backdrop-blur-xs border-l-2 border-[#D36B3D]">
                    <div>
                      <p className="font-bold text-[#D36B3D]">✔ FEASIBILITY BOUNDARY LINES</p>
                      <p className="text-[9px] text-[#F6F2EC]/80">WUI Zone II 4ft Clearance Perimeter</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Backyard Fit Check Form Card */}
            <div className="bg-[#FAFAF9] border-2 border-[#E8DFD3] rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 left-0 h-1 bg-[#D36B3D]"></div>
              
              <h3 className="text-xl md:text-2xl font-bold text-[#2C2620] mb-2 font-display">
                {planning?.formCard?.title ?? 'Run a Backyard Fit Check'}
              </h3>
              <p className="text-xs text-[#2C2620]/70 mb-6 leading-relaxed">
                {planning?.formCard?.description ?? 'We\'ll run a preliminary check of your property\'s setbacks and wildfire rating risk remotely.'}
              </p>

              {isSubmitted ? (
                <div className="bg-[#5E7264]/10 border border-[#5E7264]/30 rounded-xl p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[#5E7264] text-white rounded-full mb-3">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-[#2C2620] mb-1 font-display">Check Request Received</h4>
                  <p className="text-xs text-[#2C2620]/80">
                    Our zoning desk has queued <strong>{address}</strong> for analysis. Expect your preliminary setback schematic blueprint via <strong>{email}</strong> in 48 hours is standard.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 text-xs font-mono underline text-[#D36B3D] hover:text-[#2C2620]"
                  >
                    Request another property lookup
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#5E7264] font-bold mb-1.5">
                      Property Postal Address
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. 1928 Oak Vista Way, Santa Rosa, CA" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="w-full text-xs p-3 rounded-lg bg-[#F6F2EC] border border-[#E8DFD3] focus:border-[#D36B3D] focus:ring-1 focus:ring-[#D36B3D] outline-none text-[#2C2620]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-[#5E7264] font-bold mb-1.5">
                        Your Full Name
                      </label>
                      <input 
                        type="text" 
                        placeholder="John Doe" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full text-xs p-3 rounded-lg bg-[#F6F2EC] border border-[#E8DFD3] focus:border-[#D36B3D] focus:ring-1 focus:ring-[#D36B3D] outline-none text-[#2C2620]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-[#5E7264] font-bold mb-1.5">
                        Email Destination
                      </label>
                      <input 
                        type="email" 
                        placeholder="john@example.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full text-xs p-3 rounded-lg bg-[#F6F2EC] border border-[#E8DFD3] focus:border-[#D36B3D] focus:ring-1 focus:ring-[#D36B3D] outline-none text-[#2C2620]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-[#5E7264] font-bold mb-1.5">
                      Primary ADU Intent
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      <label className="flex items-center justify-between p-2.5 bg-[#F6F2EC] border border-[#E8DFD3] rounded-lg cursor-pointer hover:border-[#D36B3D] text-[11px] font-semibold text-[#2C2620]">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#5E7264]" /> Rent
                        </span>
                        <input 
                          type="radio" 
                          name="goal-intent" 
                          checked={aduGoal === 'rental'} 
                          onChange={() => setAduGoal('rental')}
                          className="text-[#D36B3D] focus:ring-[#D36B3D]" 
                        />
                      </label>

                      <label className="flex items-center justify-between p-2.5 bg-[#F6F2EC] border border-[#E8DFD3] rounded-lg cursor-pointer hover:border-[#D36B3D] text-[11px] font-semibold text-[#2C2620]">
                        <span className="flex items-center gap-1">
                          Family
                        </span>
                        <input 
                          type="radio" 
                          name="goal-intent" 
                          checked={aduGoal === 'family'} 
                          onChange={() => setAduGoal('family')}
                          className="text-[#D36B3D] focus:ring-[#D36B3D]" 
                        />
                      </label>

                      <label className="flex items-center justify-between p-2.5 bg-[#F6F2EC] border border-[#E8DFD3] rounded-lg cursor-pointer hover:border-[#D36B3D] text-[11px] font-semibold text-[#2C2620]">
                        <span className="flex items-center gap-1">
                          Care
                        </span>
                        <input 
                          type="radio" 
                          name="goal-intent" 
                          checked={aduGoal === 'care'} 
                          onChange={() => setAduGoal('care')}
                          className="text-[#D36B3D] focus:ring-[#D36B3D]" 
                        />
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3 bg-[#D36B3D] hover:bg-[#B75429] text-white font-mono text-xs uppercase tracking-widest font-bold rounded transition-colors shadow-sm"
                  >
                    {planning?.formCard?.buttonText ?? 'Submit Free Check Request'}
                  </button>

                  <p className="text-[10px] text-center text-[#5E7264] mt-2 font-mono">
                    🛡 We verify local satellite elevation, WUI registers & water path charts.
                  </p>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
