import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Check, ClipboardList, HelpCircle, ArrowRight, Mail } from 'lucide-react';

export const AduReadinessChecklistBand: React.FC = () => {
  const checklistData = siteContent?.checklist;
  const groups = checklistData?.groups ?? [];

  // Parse state map flatly
  const [checkedStates, setCheckedStates] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    groups.forEach((group) => {
      group.items.forEach((item) => {
        initial[item.text] = item.completedByDefault;
      });
    });
    return initial;
  });

  const [emailSent, setEmailSent] = useState(false);
  const [hOwnerEmail, setHownerEmail] = useState('');

  const toggleCheck = (text: string) => {
    setCheckedStates(prev => ({
      ...prev,
      [text]: !prev[text]
    }));
  };

  // Compute standard percentage target
  const totalItems = Object.keys(checkedStates).length || 1;
  const tickedCount = Object.values(checkedStates).filter(Boolean).length;
  const scorePercent = Math.round((tickedCount / totalItems) * 100);

  const handleSendChecklist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hOwnerEmail) return;
    setEmailSent(true);
    setTimeout(() => {
      setEmailSent(false);
      setHownerEmail('');
    }, 4500);
  };

  return (
    <section id="checklist" className="py-20 md:py-28" style={{ backgroundColor: '#EFE5D9' }}>
      <div className={designSystem.spacing.containerMax}>
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-[#D36B3D] font-bold block mb-3">
            [ Interactive Feasibility Gauge ]
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#2C2620] mb-4">
            {checklistData?.title ?? 'Are You ADU-Ready?'}
          </h2>
          <p className="text-base text-[#2C2620]/80">
            {checklistData?.subtitle ?? 'Before launching a design, discover your property readiness with a simple checklist. How many items can you tick?'}
          </p>
        </div>

        {/* 2-Column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Segmented Checklist lists */}
          <div className="lg:col-span-7 space-y-8">
            {groups.map((group, groupIdx) => (
              <div 
                key={groupIdx} 
                className="bg-[#FAFAF9] rounded-2xl border border-[#E8DFD3] p-6 shadow-2xs"
              >
                <div className="flex items-center gap-2 mb-4 border-b border-[#E8DFD3] pb-3">
                  <ClipboardList className="w-4 h-4 text-[#D36B3D]" />
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#D36B3D] font-bold">
                    {group.category}
                  </h4>
                </div>

                <div className="space-y-4">
                  {(group.items ?? []).map((item, itemIdx) => {
                    const isChecked = checkedStates[item.text] ?? false;
                    return (
                      <div 
                        key={itemIdx}
                        onClick={() => toggleCheck(item.text)}
                        className={`flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer select-none ${
                          isChecked 
                            ? 'bg-[#F6F2EC] border-[#5E7264]/40 text-[#2C2620]' 
                            : 'bg-white border-[#E8DFD3] text-[#2C2620]/75 hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded flex items-center justify-center border-2 mt-0.5 transition-colors ${
                          isChecked ? 'bg-[#5E7264] border-[#5E7264] text-white' : 'bg-white border-[#E8DFD3]'
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                        </div>
                        <span className="text-xs md:text-sm font-medium">
                          {item.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Metric gauge box (Sticky style card) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            
            <div className="bg-[#FAFAF9] border-2 border-[#D36B3D]/30 rounded-2xl p-6 md:p-8 shadow-sm">
              <span className="text-[10px] font-mono tracking-widest text-[#5E7264] block mb-1 uppercase">
                Interactive Diagnosis
              </span>
              <h3 className="text-xl md:text-2xl font-display font-bold text-[#2C2620] mb-4">
                {checklistData?.meterTitle ?? 'Your Readiness Meter'}
              </h3>
              
              {/* Score Bar with labels */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-baseline text-xs font-mono">
                  <span className="text-[#5E7264]">Checked Standards Score:</span>
                  <span className="text-lg font-bold text-[#D36B3D]">{scorePercent}%</span>
                </div>
                
                {/* Visual Bar gauge container */}
                <div className="h-4 bg-[#F6F2EC] rounded-full overflow-hidden border border-[#E8DFD3] p-0.5">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ 
                      width: `${scorePercent}%`,
                      backgroundColor: scorePercent > 60 ? '#5E7264' : '#D36B3D'
                    }}
                  ></div>
                </div>

                <p className="text-xs text-[#2C2620]/80 leading-relaxed mt-1">
                  {scorePercent > 60 
                    ? 'Excellent shape. You have bypassed the major site, zoning, and slope setbacks issues that delay common California ADU designs by months.'
                    : 'A good foundation. We will need to investigate access routes and zoning limits closely to avoid typical municipal roadblocks.'
                  }
                </p>
              </div>

              {/* Email / Call Call actions */}
              <div className="pt-6 border-t border-[#E8DFD3] space-y-4">
                
                {emailSent ? (
                  <div className="p-4 bg-[#5E7264]/10 border border-[#5E7264]/20 rounded-xl text-center text-xs">
                    <Check className="w-5 h-5 text-[#5E7264] mx-auto mb-1" />
                    <p className="font-bold text-[#2C2620]">Checklist Dispatched!</p>
                    <p className="text-[11px] text-[#5E7264] mt-0.5">Check your inbox shortly for an interactive link and area guide.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSendChecklist} className="space-y-2">
                    <label className="block text-[10px] font-mono uppercase tracking-widest text-[#5E7264] font-bold">
                       Get this saved to your records
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="email" 
                        placeholder="your@email.com" 
                        value={hOwnerEmail}
                        onChange={(e) => setHownerEmail(e.target.value)}
                        required
                        className="flex-grow p-2.5 rounded-lg border border-[#E8DFD3] text-xs bg-white outline-none focus:border-[#D36B3D] text-[#2C2620]"
                      />
                      <button 
                        type="submit"
                        className="px-4 py-2.5 bg-[#5E7264] hover:bg-[#2C2620] text-white font-mono text-xs uppercase font-bold rounded tracking-wider flex items-center gap-1.5 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" /> Send
                      </button>
                    </div>
                  </form>
                )}

                <div className="pt-2">
                  <span className="block text-[9px] font-mono text-center text-[#5E7264] uppercase mb-2">
                     or request active advisory
                  </span>
                  
                  <a
                    href="#fit-lines"
                    className="w-full py-3 px-4 bg-[#D36B3D] hover:bg-[#B75429] text-white text-xs font-mono font-bold uppercase tracking-wider rounded text-center block shadow-xs transition-colors"
                  >
                     Book 20-Min Feasibility Call
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
