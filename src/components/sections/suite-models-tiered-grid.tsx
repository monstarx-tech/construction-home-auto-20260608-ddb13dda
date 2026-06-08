import React, { useState } from 'react';
import { siteContent, ADUModel } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { ShieldCheck, CalendarRange, Ruler, HelpCircle, Check, X } from 'lucide-react';

export const SuiteModelsTieredGrid: React.FC = () => {
  const overview = siteContent?.modelsOverview;
  const models = overview?.models ?? [];
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedModelForModal, setSelectedModelForModal] = useState<ADUModel | null>(null);

  // Simple filter logic for mobile context if they want quick lookups
  const filteredModels = activeTab === 'all' 
    ? models 
    : models.filter(m => m.id.includes(activeTab));

  return (
    <section id="models" className="py-20 md:py-28" style={{ backgroundColor: '#FAF8F5' }}>
      <div className={designSystem.spacing.containerMax}>
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-[#D36B3D] font-bold block mb-3">
            [ Catalog Blueprint Series ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#2C2620] mb-4">
            {overview?.title ?? 'Backyard Suite Models'}
          </h2>
          <p className="text-[#2C2620]/80 text-base md:text-lg max-w-2xl">
            {overview?.subtitle ?? 'Three highly engineered, site-sensitive layouts designed for rapid permitting and deep wildfire/heat resilience.'}
          </p>
        </div>

        {/* Mini Sticky-Like Filter Chips for comfortable mobile view */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-[#E8DFD3]">
          <button 
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 font-mono text-xs rounded-full border transition-all ${
              activeTab === 'all' 
                ? 'bg-[#2C2620] text-white border-[#2C2620]' 
                : 'bg-white text-[#2C2620] border-[#E8DFD3] hover:border-[#D36B3D]'
            }`}
          >
            Show All ({models.length})
          </button>
          <button 
            onClick={() => setActiveTab('320')}
            className={`px-4 py-2 font-mono text-xs rounded-full border transition-all ${
              activeTab === '320' 
                ? 'bg-[#2C2620] text-white border-[#2C2620]' 
                : 'bg-white text-[#2C2620] border-[#E8DFD3] hover:border-[#D36B3D]'
            }`}
          >
            Compact Studio (320 sq.ft)
          </button>
          <button 
            onClick={() => setActiveTab('380')}
            className={`px-4 py-2 font-mono text-xs rounded-full border transition-all ${
              activeTab === '380' 
                ? 'bg-[#2C2620] text-white border-[#2C2620]' 
                : 'bg-white text-[#2C2620] border-[#E8DFD3] hover:border-[#D36B3D]'
            }`}
          >
            Mid-Size Rental (380 sq.ft)
          </button>
          <button 
            onClick={() => setActiveTab('440')}
            className={`px-4 py-2 font-mono text-xs rounded-full border transition-all ${
              activeTab === '440' 
                ? 'bg-[#2C2620] text-white border-[#2C2620]' 
                : 'bg-white text-[#2C2620] border-[#E8DFD3] hover:border-[#D36B3D]'
            }`}
          >
            Spacious Cottage (440 sq.ft)
          </button>
        </div>

        {/* Tiered Grid Layout - Desktop places Rental 380 in center as slightly raised/larger card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {filteredModels.map((model: ADUModel) => {
            // Is this the featured model code (Rental-380)?
            const isFeatured = model.id === 'rental-380';
            
            return (
              <div 
                key={model.id}
                className={`relative bg-[#FAFAF9] rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md ${
                  isFeatured 
                    ? 'lg:-translate-y-4 border-[#D36B3D] ring-2 ring-[#D36B3D]/10 lg:shadow-md' 
                    : 'border-[#E8DFD3]'
                }`}
              >
                {/* Visual Ribbon for Featured */}
                {isFeatured && (
                  <div className="absolute top-4 right-4 bg-[#D36B3D] text-white text-[10px] font-mono font-bold tracking-widest px-3 py-1 rounded shadow-sm z-20">
                    MOST VERSATILE
                  </div>
                )}

                {/* Top Corner Architecture markup style label */}
                <span className="absolute top-4 left-4 bg-[#2C2620]/90 text-[#F6F2EC] text-[9px] font-mono tracking-widest px-2.5 py-1 rounded-sm z-20 uppercase">
                  {model.id === 'guest-320' && 'North Light Focus'}
                  {model.id === 'rental-380' && 'Double Envelope Line'}
                  {model.id === 'care-440' && 'Universal Path Grade'}
                </span>

                {/* Model Image Band */}
                <div className="relative h-64 overflow-hidden bg-stone-200">
                  <img 
                    src={model.imageUrl} 
                    alt={model.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  
                  {/* Subtle Diagram Overlay Label inside Image */}
                  <div className="absolute bottom-3 left-3 bg-black/85 text-white/95 text-[10px] uppercase tracking-wider px-2 py-1 font-mono rounded border border-[#E8DFD3]/20">
                     [ {model.size} footprint check ]
                  </div>
                </div>

                {/* Card Content Details */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-2xl font-bold text-[#2C2620]">{model.name}</h3>
                      <span className="text-xs font-mono font-bold text-[#D36B3D] whitespace-nowrap">
                        {model.size}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-[#5E7264] mb-4">
                      Ideal lot requirement: <span className="text-[#2C2620] font-normal">{model.idealLot}</span>
                    </p>

                    <p className="text-sm text-[#2C2620]/80 leading-relaxed mb-6">
                      {model.description}
                    </p>

                    {/* Resilience Feature Bullets */}
                    <div className="mb-6 space-y-2">
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D36B3D] font-bold">
                        ★ Environment & Fire Safeguards
                      </h4>
                      <ul className="space-y-1.5">
                        {(model.resilienceFeatures ?? []).map((feature, idx) => (
                          <li key={idx} className="text-xs text-[#2C2620]/90 flex items-start gap-2">
                            <span className="text-[#D36B3D] font-bold mt-0.5">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specs / Frame lists */}
                    <div className="mb-6 pt-4 border-t border-[#E8DFD3] space-y-1">
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#5E7264]">
                        Physical Framing Blueprint Specs
                      </h4>
                      {(model.specs ?? []).map((specStr, i) => (
                        <p key={i} className="text-xs text-[#2C2620]/75">
                          • {specStr}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Action Strip */}
                  <div className="pt-4 border-t border-[#E8DFD3] flex flex-col gap-3">
                    <div className="flex justify-between items-center text-sm font-bold text-[#2C2620]">
                      <span className="font-mono text-xs text-[#5E7264] font-normal">Pricing Framework</span>
                      <span className="font-display font-medium text-base text-[#D36B3D]">{model.priceEstimate}</span>
                    </div>

                    <button 
                      onClick={() => setSelectedModelForModal(model)}
                      className={`w-full py-3 px-4 rounded text-center text-xs tracking-wider uppercase font-bold font-mono transition-all ${
                        isFeatured 
                          ? 'bg-[#2C2620] hover:bg-[#D36B3D] text-white' 
                          : 'bg-transparent border border-[#2C2620] hover:bg-[#2C2620] hover:text-white text-[#2C2620]'
                      }`}
                    >
                      See layout & pricing overview
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Model Spec Deep Dive Modal */}
      {selectedModelForModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity">
          <div className="bg-[#F6F2EC] max-w-2xl w-full rounded-2xl overflow-hidden border border-[#D36B3D] shadow-2xl flex flex-col relative">
            <button 
              onClick={() => setSelectedModelForModal(null)}
              className="absolute top-4 right-4 bg-white/90 rounded-full p-1.5 text-stone-700 hover:text-black hover:bg-white z-10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 md:p-8">
              <span className="text-[11px] font-mono tracking-wider text-[#D36B3D] uppercase block mb-1">
                Emberline Architectural File
              </span>
              <h3 className="text-3xl font-display font-bold text-[#2C2620] mb-2">
                {selectedModelForModal.name} Model Blueprint
              </h3>
              <p className="text-xs font-mono text-[#5E7264] mb-4">
                Designed under California Assembly Bill 68 & Wildfire WUI Building Codes.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                  <img 
                    src={selectedModelForModal.imageUrl} 
                    alt={selectedModelForModal.name} 
                    className="w-full h-48 object-cover rounded-xl border border-[#E8DFD3]"
                  />
                  
                  {/* Mock Site layout plan details */}
                  <div className="bg-[#FAFAF9] border border-[#E8DFD3] rounded-xl p-4 mt-4">
                    <p className="text-xs font-mono font-bold text-[#2C2620] mb-2 uppercase">
                      Site Requirements
                    </p>
                    <ul className="text-xs space-y-1.5 text-[#2C2620]/80">
                      <li>• Sloped Grade Tolerance: Up to 15%</li>
                      <li>• Trench Line Path: Direct link permitted</li>
                      <li>• Main dwelling distance: Min. 10 feet</li>
                      <li>• Maximum ridge height: 16 feet limit</li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-mono text-[#D36B3D] uppercase font-bold">Planned Use Scopes</p>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {(selectedModelForModal.useCases ?? []).map((use, i) => (
                          <span key={i} className="bg-white px-2 py-1 text-[11px] text-[#2C2620] rounded border border-[#E8DFD3]">
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-mono text-[#5E7264] uppercase font-bold">Resilience & Shell Systems</p>
                      <div className="space-y-2 mt-2">
                        {(selectedModelForModal.resilienceFeatures ?? []).map((res, i) => (
                          <div key={i} className="flex gap-2 items-start text-xs text-[#2C2620]">
                            <span className="text-[#D36B3D]">✔</span>
                            <span>{res}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#FAF8F5] p-3 rounded border border-[#D36B3D]/10">
                      <p className="text-xs font-mono font-bold text-[#D36B3D] mb-1">Standard Assembly Charge</p>
                      <p className="text-lg font-bold text-[#2C2620]">{selectedModelForModal.priceEstimate}</p>
                      <p className="text-[10px] text-[#5E7264]">Includes base architecture files, direct local permits filing coordination & site construction.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E8DFD3] flex justify-end gap-3">
                <button 
                  onClick={() => setSelectedModelForModal(null)}
                  className="px-4 py-2 text-xs font-mono uppercase text-[#5E7264] hover:text-[#2C2620]"
                >
                  Close Blueprint
                </button>
                <a
                  href="#fit-lines"
                  onClick={() => setSelectedModelForModal(null)}
                  className="px-6 py-2.5 bg-[#D36B3D] hover:bg-[#B75429] text-white text-xs font-mono uppercase font-bold tracking-wider rounded"
                >
                  Run Backyard Fit Check
                </a>
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
};
