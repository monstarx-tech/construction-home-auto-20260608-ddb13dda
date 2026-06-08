import React, { useState } from 'react';
import { siteContent, GalleryItem } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Leaf, Wind, ShieldAlert, TreePine, ChevronUp, Hammer, Info } from 'lucide-react';

export const ClimateResilientGalleryMosaic: React.FC = () => {
  const gallery = siteContent?.gallery;
  const items = gallery?.items ?? [];

  const [activeItemForDetail, setActiveItemForDetail] = useState<GalleryItem | null>(null);

  // Helper to render lucide icon dynamically based on item setting
  const renderResilienceIcon = (iconName: string) => {
    const cls = "w-4 h-4 text-[#D36B3D]";
    switch (iconName) {
      case 'Leaf': return <Leaf className={cls} />;
      case 'Wind': return <Wind className={cls} />;
      case 'ShieldAlert': return <ShieldAlert className={cls} />;
      case 'TreePine': return <TreePine className={cls} />;
      case 'ChevronUp': return <ChevronUp className={cls} />;
      case 'Hammer': return <Hammer className={cls} />;
      default: return <ShieldAlert className={cls} />;
    }
  };

  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: '#FAF8F5' }}>
      <div className={designSystem.spacing.containerMax}>
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-center mx-auto">
          <span className="text-xs uppercase font-mono tracking-widest text-[#5E7264] font-bold block mb-3">
            [ Spatial Integration Portfolio ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#2C2620] mb-4">
            {gallery?.title ?? 'Our Resilient Living Gallery'}
          </h2>
          <p className="text-[#2C2620]/80 text-base max-w-xl mx-auto">
            {gallery?.subtitle ?? 'Explore close-up captures of crafted ADUs that harmoniously respect neighbor properties, manage extreme summer heat, and block airborne embers.'}
          </p>
        </div>

        {/* 
          ASUMMETRIC MOSAIC GRID:
          - Image INDEX 0 spans full width or large hero block
          - Index 1 to 4 form a cohesive rhythm with details 
        */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Large Leading Shot (Index 0) */}
          {items[0] && (
            <div className="md:col-span-12 lg:col-span-8 relative rounded-2xl overflow-hidden border border-[#E8DFD3] shadow-xs group bg-stone-200">
              <img 
                src={items[0].imageUrl} 
                alt={items[0].label} 
                className="w-full h-80 md:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay with labels (Visual Hook) */}
              <div className="absolute inset-0 pointer-events-none p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="bg-[#2C2620]/90 text-white font-mono text-[9px] uppercase px-2.5 py-1.5 rounded tracking-wider">
                     PROJECT 109 // {items[0].location}
                  </span>
                  <div className="bg-[#F6F2EC] text-[#2C2620] px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
                    {renderResilienceIcon(items[0].featureIcon)}
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">{items[0].featureLabel}</span>
                  </div>
                </div>

                <div className="bg-[#FAF8F5]/95 p-4 rounded-xl max-w-sm border border-[#E8DFD3] pointer-events-auto">
                  <h4 className="font-display font-bold text-[#2C2620] text-sm md:text-base">{items[0].label}</h4>
                  <p className="text-xs text-[#2C2620]/80 mt-1 leading-relaxed">{items[0].description}</p>
                </div>
              </div>
            </div>
          )}

          {/* Tall Vertical Slice or side card (Index 4) */}
          {items[4] && (
            <div className="md:col-span-6 lg:col-span-4 relative rounded-2xl overflow-hidden border border-[#E8DFD3] shadow-xs group bg-stone-200 flex flex-col">
              <div className="relative h-64 md:h-full flex-grow">
                <img 
                  src={items[4].imageUrl} 
                  alt={items[4].label} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Visual Hook Indicator lines */}
                <div className="absolute top-4 right-4 bg-white/95 text-[#2C2620] px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-xs font-mono text-[10px]">
                  {renderResilienceIcon(items[4].featureIcon)}
                  <span>{items[4].featureLabel}</span>
                </div>
              </div>
              <div className="p-5 bg-white border-t border-[#E8DFD3]">
                <span className="text-[10px] font-mono tracking-widest text-[#5E7264] block mb-1 uppercase">
                  {items[4].location}
                </span>
                <h4 className="font-display font-semibold text-[#2C2620] text-sm">{items[4].label}</h4>
                <p className="text-xs text-[#2C2620]/75 mt-1">{items[4].description}</p>
              </div>
            </div>
          )}

          {/* 2x2 Style smaller components (Index 1, 2, 3, 5) */}
          <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-4 gap-6">
            {[items[1], items[2], items[3], items[5]].filter(Boolean).map((item, idx) => (
              <div 
                key={item.id} 
                className="bg-[#FAFAF9] rounded-2xl overflow-hidden border border-[#E8DFD3] flex flex-col justify-between group"
              >
                <div className="relative h-48 overflow-hidden bg-stone-200">
                  <img 
                    src={item.imageUrl} 
                    alt={item.label} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-2 left-2 bg-[#2C2620]/90 text-white text-[9px] uppercase font-mono px-2 py-0.5 rounded">
                     {item.location}
                  </div>
                </div>

                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-stone-500 mb-2">
                      {renderResilienceIcon(item.featureIcon)}
                      <span className="text-[10px] font-mono tracking-wide text-[#D36B3D] uppercase font-bold">
                        {item.featureLabel}
                      </span>
                    </div>
                    <h5 className="font-display font-bold text-[#2C2620] text-sm mb-1">{item.label}</h5>
                    <p className="text-xs text-[#2C2620]/80 leading-relaxed line-clamp-2">{item.description}</p>
                  </div>

                  <button 
                    onClick={() => setActiveItemForDetail(item)}
                    className="text-[10px] font-mono text-[#D36B3D] hover:text-[#2C2620] mt-3 pt-3 border-t border-[#E8DFD3]/60 font-bold uppercase tracking-wider text-left self-start flex items-center gap-1"
                  >
                    <Info className="w-3.5 h-3.5" /> Read Tech Spec Log
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Closing Micro action */}
        <div className="mt-12 text-center">
          <p className="text-xs text-[#2C2620]/70 font-mono mb-4">
             Need specialized materials specifications or zoning logs?
          </p>
          <a
            href="#checklist"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#2C2620] hover:bg-[#D36B3D] text-white text-xs font-mono uppercase tracking-widest font-bold rounded transition-colors"
          >
            {gallery?.ctaText ?? 'See full project notes & environmental logs'} →
          </a>
        </div>

      </div>

      {/* Dynamic Gallery Detail Lightbox / Spec Reader */}
      {activeItemForDetail && (
        <div className="fixed inset-0 bg-[#2C2620]/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#FAF8F5] max-w-md w-full rounded-2xl overflow-hidden border border-[#D36B3D] p-6 shadow-2xl relative">
            <h4 className="text-lg font-display font-bold text-[#2C2620] mb-1">{activeItemForDetail.label}</h4>
            <p className="text-xs font-mono text-[#5E7264] mb-4">{activeItemForDetail.location} / Environmental File</p>

            <img 
              src={activeItemForDetail.imageUrl} 
              alt={activeItemForDetail.label} 
              className="w-full h-48 object-cover rounded-lg mb-4 border border-[#E8DFD3]"
            />

            <div className="bg-white p-3 rounded-lg border border-[#E8DFD3] text-xs space-y-2 mb-6">
              <p className="font-bold text-[#D36B3D] flex items-center gap-1">
                {renderResilienceIcon(activeItemForDetail.featureIcon)}
                <span>Resilience Metric: {activeItemForDetail.featureLabel}</span>
              </p>
              <p className="text-[#2C2620]/80 leading-relaxed">
                {activeItemForDetail.description}
              </p>
              <div className="pt-2 border-t border-stone-200 mt-2 text-[10px] text-[#5E7264] font-mono">
                Materials: Non-combustible framing assembly limit, Class A mineral cavity fill, ember-shield non-baffled ventilation setup.
              </div>
            </div>

            <div className="flex justify-end">
              <button 
                onClick={() => setActiveItemForDetail(null)}
                className="px-4 py-2 bg-[#2C2620] hover:bg-[#D36B3D] text-white text-xs font-mono uppercase rounded transition-colors"
              >
                Close Spec Sheet
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
