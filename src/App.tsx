import React, { useState } from 'react';
import { siteContent } from './lib/siteContent';
import { designSystem } from './lib/designSystem';
import { HeroYardContextSplit } from './components/sections/hero-yard-context-split';
import { SuiteModelsTieredGrid } from './components/sections/suite-models-tiered-grid';
import { BackyardFitDiagramFlow } from './components/sections/backyard-fit-diagram-flow';
import { ClimateResilientGalleryMosaic } from './components/sections/climate-resilient-gallery-mosaic';
import { PermitToKeysRail } from './components/sections/permit-to-keys-rail';
import { HomeownerVignetteStory } from './components/sections/homeowner-vignette-story';
import { AduReadinessChecklistBand } from './components/sections/adu-readiness-checklist-band';
import { FooterMicroSitemapContact } from './components/sections/footer-micro-sitemap-contact';
import { AlignRight, X, Phone, ShieldCheck, HelpCircle } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollToSegment = (elementId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-body selection:bg-[#D36B3D] selection:text-white" style={{ backgroundColor: '#F6F2EC' }}>
      
      {/* 
        NAVIGATION BAR: Target look and feel:
        Right aligned text nav + Pill button. Slider custom menu on mobile.
      */}
      <header className="sticky top-0 z-40 bg-[#F6F2EC]/85 backdrop-blur-md border-b border-[#E8DFD3]/80 transition-all">
        <div className={designSystem.spacing.containerMax}>
          <div className="h-16 md:h-20 flex items-center justify-between">
            
            {/* Left brand signature */}
            <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-[#2C2620] text-lg md:text-xl tracking-tight leading-none">
                  Emberline
                </span>
                <span className="bg-[#D36B3D] text-[8px] font-mono text-white px-1.5 py-0.5 rounded font-bold uppercase">
                  WUI Smart
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#5E7264] tracking-widest uppercase leading-none mt-1">
                Backyard Suites
              </span>
            </div>

            {/* Right-aligned text nav */}
            <nav className="hidden lg:flex items-center gap-8">
              <button 
                onClick={() => handleScrollToSegment('models')}
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#2C2620]/90 hover:text-[#D36B3D] transition-colors"
              >
                Models
              </button>
              <button 
                onClick={() => handleScrollToSegment('fit-lines')}
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#2C2620]/90 hover:text-[#D36B3D] transition-colors"
              >
                Backyard Fit
              </button>
              <button 
                onClick={() => handleScrollToSegment('process')}
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#2C2620]/90 hover:text-[#D36B3D] transition-colors"
              >
                Process
              </button>
              <button 
                onClick={() => handleScrollToSegment('story')}
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#2C2620]/90 hover:text-[#D36B3D] transition-colors"
              >
                Story
              </button>
              <button 
                onClick={() => handleScrollToSegment('checklist')}
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#2C2620]/90 hover:text-[#D36B3D] transition-colors"
              >
                Checklist
              </button>

              {/* Pill-shaped Plan Your ADU action button */}
              <button 
                onClick={() => handleScrollToSegment('fit-lines')}
                className="px-5 py-2.5 bg-[#D36B3D] hover:bg-[#2C2620] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-colors shadow-xs"
              >
                Plan Your ADU
              </button>
            </nav>

            {/* Mobile nav indicator action toggle header link */}
            <div className="flex lg:hidden items-center gap-4">
              <a 
                href={`tel:${siteContent.phone}`}
                className="p-2 border border-[#E8DFD3] rounded-full text-[#2C2620] hover:text-[#D36B3D] bg-white shadow-xs"
                aria-label="Call studio desk"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#2C2620] focus:outline-none"
                aria-label="Toggle structural menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <AlignRight className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile slide-down navigation panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-[#F6F2EC] border-b border-[#E8DFD3] shadow-lg py-6 px-4 space-y-4 animate-fadeIn">
            <div className="grid grid-cols-1 gap-2">
              <button 
                onClick={() => handleScrollToSegment('models')}
                className="w-full py-3 px-4 text-left text-xs font-mono uppercase tracking-wider font-bold text-[#2C2620] hover:bg-[#FAF8F5] rounded-lg"
              >
                1. Catalog Models Overview
              </button>
              <button 
                onClick={() => handleScrollToSegment('fit-lines')}
                className="w-full py-3 px-4 text-left text-xs font-mono uppercase tracking-wider font-bold text-[#2C2620] hover:bg-[#FAF8F5] rounded-lg"
              >
                2. Backyard Setback & Fit Check
              </button>
              <button 
                onClick={() => handleScrollToSegment('process')}
                className="w-full py-3 px-4 text-left text-xs font-mono uppercase tracking-wider font-bold text-[#2C2620] hover:bg-[#FAF8F5] rounded-lg"
              >
                3. Permit & Siting Timeline
              </button>
              <button 
                onClick={() => handleScrollToSegment('story')}
                className="w-full py-3 px-4 text-left text-xs font-mono uppercase tracking-wider font-bold text-[#2C2620] hover:bg-[#FAF8F5] rounded-lg"
              >
                4. Santa Rosa Homeowner Story
              </button>
              <button 
                onClick={() => handleScrollToSegment('checklist')}
                className="w-full py-3 px-4 text-left text-xs font-mono uppercase tracking-wider font-bold text-[#2C2620] hover:bg-[#FAF8F5] rounded-lg"
              >
                5. ADU Readiness Meter
              </button>
            </div>

            {/* Micro action info box */}
            <div className="pt-4 border-t border-[#E8DFD3] flex flex-col gap-3">
              <button 
                onClick={() => handleScrollToSegment('fit-lines')}
                className="w-full py-3.5 bg-[#D36B3D] text-white text-xs font-mono uppercase tracking-wider font-bold text-center rounded-xl block"
              >
                Plan Your ADU Now
              </button>
              <p className="text-[10px] text-center text-[#5E7264] font-mono">
                📞 Hotline advisory: {siteContent.phone}
              </p>
            </div>
          </div>
        )}

      </header>

      {/* Main page sections structured per visual rhythm directive */}
      <main className="flex-grow">
        
        {/* SECTION 1: Orientation Hero Context Split */}
        <HeroYardContextSplit />

        {/* SECTION 2: ADU Suite Models tier layout grid */}
        <SuiteModelsTieredGrid />

        {/* SECTION 3: Backyard Siting, Fit, Risk Check map planning diagram */}
        <BackyardFitDiagramFlow />

        {/* SECTION 4: Climate Resilient Mosaic Gallery */}
        <ClimateResilientGalleryMosaic />

        {/* SECTION 5: Permit to keys timeline rail */}
        <PermitToKeysRail />

        {/* SECTION 6: Proof vignette - rich homeowner biography */}
        <HomeownerVignetteStory />

        {/* SECTION 7: Readiness checklist diagnostic meter tool */}
        <AduReadinessChecklistBand />

      </main>

      {/* SECTION 8: Compact footer & Service map county grid */}
      <FooterMicroSitemapContact />

      {/* Persistent Call-to-action strip for mobile views */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#2C2620]/95 backdrop-blur-xs border-t border-[#D36B3D]/30 py-3 px-4 flex lg:hidden items-center justify-between">
        <div>
          <span className="block text-[8px] font-mono text-[#D36B3D] uppercase tracking-widest font-bold">
            Emberline ADUs
          </span>
          <span className="block text-xs font-medium text-stone-200">
            Next-day local zoning preview
          </span>
        </div>
        <button 
          onClick={() => handleScrollToSegment('fit-lines')}
          className="px-4 py-2 bg-[#D36B3D] hover:bg-[#B75429] text-white text-[10px] font-mono uppercase font-bold rounded"
        >
          Check My Yard
        </button>
      </div>

    </div>
  );
}
