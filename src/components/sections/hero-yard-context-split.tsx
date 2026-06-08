import React, { useState } from 'react';
import { siteContent, GoalChip } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Sparkles, Home, ShieldCheck, Heart } from 'lucide-react';

export const HeroYardContextSplit: React.FC = () => {
  const heroContent = siteContent?.hero;
  const goalChips = heroContent?.goalChips ?? [];
  
  // Set default selected option to first goal chip
  const [selectedGoalId, setSelectedGoalId] = useState<string>(goalChips[0]?.id ?? '');

  const activeChip = goalChips.find(chip => chip.id === selectedGoalId) ?? goalChips[0];

  const handleScrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:py-28" style={{ backgroundColor: '#F6F2EC' }}>
      {/* Visual Hook: Subtle dashed guide marking line background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg width="100%" height="100%" className="absolute inset-0">
          <line x1="10%" y1="20%" x2="90%" y2="20%" stroke="#2C2620" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="35%" y1="0%" x2="35%" y2="100%" stroke="#2C2620" strokeWidth="1" strokeDasharray="6,4" />
          <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="#2C2620" strokeWidth="1" strokeDasharray="6,4" />
          <circle cx="35%" cy="20%" r="8" fill="none" stroke="#D36B3D" strokeWidth="2" />
          <text x="36%" y="19%" fill="#D36B3D" className="text-[10px] font-mono tracking-widest uppercase">Zoning Line Offset</text>
        </svg>
      </div>

      <div className={`${designSystem.spacing.containerMax} relative z-10`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: 60% Width on Desktop -> High Context Dusk Backyard & Interactive-like view */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            
            {/* Architectural markup photo container */}
            <div className="relative rounded-2xl overflow-hidden border border-[#E8DFD3] shadow-md bg-[#FAFAF9] group">
              {/* Image element */}
              <img 
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=1400" 
                alt="Emberline Backyard Suite lit up beautifully at dusk" 
                className="w-full h-[320px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Diagrammatic Overlays (Visual Hook) in action */}
              <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="bg-[#2C2620]/90 text-white text-[10px] uppercase font-mono tracking-widest px-3 py-1.5 rounded-sm backdrop-blur-sm border border-[#5E7264]">
                    Setback: 4.0 FT Protected
                  </span>
                  <span className="bg-[#D36B3D]/95 text-white text-[10px] uppercase font-mono tracking-widest px-3 py-1.5 rounded-sm backdrop-blur-sm">
                    Ember Barrier Active
                  </span>
                </div>

                <div className="space-y-2">
                  {/* Subtle label line overlay */}
                  <div className="flex items-center space-x-2">
                    <span className="w-16 h-[1px] bg-[#D36B3D] border-dashed border-b"></span>
                    <span className="text-white text-[11px] font-mono uppercase bg-[#2C2620]/80 px-2 py-0.5 rounded">
                      Neighbor Shade Protection Plane (45° Limit)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-16 h-[1px] bg-[#5E7264] border-dashed border-b"></span>
                    <span className="text-white text-[11px] font-mono uppercase bg-[#2C2620]/80 px-2 py-0.5 rounded">
                      Emberline Fire Perimeter Zero-Clutter Line
                    </span>
                  </div>
                </div>
              </div>

              {/* Model Thumbnail Preview Box - dynamically matches state */}
              <div className="absolute bottom-4 right-4 max-w-xs bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-[#E8DFD3] transition-all duration-300">
                <p className="text-[10px] uppercase tracking-wider text-[#D36B3D] font-semibold mb-1">
                  Selected Goal Option
                </p>
                <div className="flex gap-3 items-center">
                  <img 
                    src={activeChip?.imageUrl} 
                    alt={activeChip?.title} 
                    className="w-14 h-14 rounded-lg object-cover border border-[#E3DEC3]"
                  />
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#2C2620]">{activeChip?.title}</h4>
                    <p className="text-xs text-[#5E7264] line-clamp-1">{activeChip?.tagline}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Micro layout helper line */}
            <div className="flex justify-between items-center text-xs text-[#5E7264] px-1 font-mono">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D36B3D]" /> WUI Fire Code Complaint
              </span>
              <span>Santa Rosa Municipal Standards</span>
            </div>
          </div>

          {/* RIGHT COLUMN: 40% Width on Desktop -> Text presentation and active selection */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            
            <div className="inline-flex items-center gap-2 bg-[#F9ECE5] border border-[#D36B3D]/20 text-[#D36B3D] px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 self-start">
              <Sparkles className="w-3 h-3 text-[#D36B3D]" />
              <span>Specialist Backyard Construction</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-[#2C2620] leading-[1.1] mb-6">
              {heroContent?.headline ?? siteContent.tagline}
            </h1>

            <p className="text-base sm:text-lg text-[#2C2620]/80 leading-relaxed mb-8 font-normal">
              {heroContent?.subheadline ?? siteContent.description}
            </p>

            {/* Interactive Goal Chips Segment */}
            <div className="bg-[#FAF8F5] border border-[#E8DFD3] rounded-2xl p-5 mb-8 shadow-sm">
              <p className="text-xs uppercase font-mono tracking-wider text-[#5E7264] mb-3">
                1. What is your primary backyard goal?
              </p>
              
              <div className="grid grid-cols-3 gap-2 mb-4">
                {goalChips.map((chip: GoalChip) => {
                  const isSelected = chip.id === selectedGoalId;
                  return (
                    <button
                      key={chip.id}
                      onClick={() => setSelectedGoalId(chip.id)}
                      className={`py-2.5 px-2 rounded-lg text-xs font-semibold border transition-all text-center flex flex-col justify-center items-center gap-1 ${
                        isSelected 
                          ? 'bg-[#D36B3D] text-white border-[#D36B3D] shadow-sm scale-[1.02]' 
                          : 'bg-[#F6F2EC] text-[#2C2620] border-[#E8DFD3] hover:border-[#D36B3D]/50 hover:bg-[#FAF8F4]'
                      }`}
                    >
                      {chip.id === 'rental' && <Home className="w-3.5 h-3.5" />}
                      {chip.id === 'family' && <ShieldCheck className="w-3.5 h-3.5" />}
                      {chip.id === 'care' && <Heart className="w-3.5 h-3.5" />}
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Goal-Based Selected Paragraph Detail */}
              <div className="pt-3 border-t border-[#E8DFD3] animate-fadeIn">
                <span className="text-xs font-semibold text-[#D36B3D] block mb-1">
                  Solution Concept
                </span>
                <p className="text-xs text-[#2C2620]/90 leading-relaxed">
                  {activeChip?.description}
                </p>
              </div>
            </div>

            {/* Big Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleScrollToSection('fit-lines')}
                className="w-full sm:w-auto px-8 py-4 bg-[#D36B3D] hover:bg-[#B75429] text-white font-bold rounded-full transition-colors shadow-sm text-center font-body text-sm tracking-wide uppercase transition-all flex items-center justify-center gap-2"
              >
                {heroContent?.primaryCta ?? 'Plan Your ADU'} →
              </button>
              
              <button
                onClick={() => handleScrollToSection('models')}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-[#2C2620] hover:bg-[#2C2620] hover:text-white text-[#2C2620] font-bold rounded-full transition-colors text-center font-body text-sm tracking-wide uppercase transition-all"
              >
                {heroContent?.secondaryCta ?? 'Explore our models'}
              </button>
            </div>

            {/* Small safe trust badge footer */}
            <p className="text-[11px] text-[#5E7264] mt-4 font-mono text-center sm:text-left">
              * Serving Sonoma, Napa, Marin, Solano & Mendocino Counties.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
};
