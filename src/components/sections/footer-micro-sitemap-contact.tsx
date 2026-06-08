import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { designSystem } from '../../lib/designSystem';
import { Mail, Phone, MapPin, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export const FooterMicroSitemapContact: React.FC = () => {
  const footerData = siteContent?.footer;
  const counties = footerData?.counties ?? [];
  const quickLinks = footerData?.quickLinks ?? [];

  // Newsletter Form State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsSubmitted, setNewsSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsSubmitted(true);
    setTimeout(() => {
      setNewsSubmitted(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <footer className="pt-20 pb-12 border-t border-[#E8DFD3]" style={{ backgroundColor: '#FAF8F5' }}>
      <div className={designSystem.spacing.containerMax}>
        
        {/* Dynamic Column layout in Desktop, stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#E8DFD3]">
          
          {/* COLUMN 1: Brand block & Mission sentence (4-cols on lg) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <span className="font-display font-black text-2xl text-[#2C2620] tracking-tight">
                 EMBERLINE
              </span>
              <span className="block text-[10px] font-mono tracking-widest text-[#D36B3D] uppercase font-bold">
                 [ BACKYARD SUITES & ADUs ]
              </span>
            </div>

            <p className="text-xs md:text-sm text-[#2C2620]/80 leading-relaxed max-w-sm">
              {footerData?.mission ?? siteContent.description}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#5E7264] font-mono">
              <ShieldCheck className="w-4 h-4 text-[#D36B3D]" />
              <span>Full Assembly License 1048291-A</span>
            </div>
          </div>

          {/* COLUMN 2: Quick navigation links to sections (3-cols on lg) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#2C2620] font-bold pb-2 border-b border-[#E8DFD3]/80">
              Navigation File
            </h4>
            
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href} 
                    className="text-xs text-[#2C2620]/80 hover:text-[#D36B3D] hover:underline transition-all block font-medium"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Regional context counties & hours (5-cols on lg) */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#2C2620] font-bold pb-2 border-b border-[#E8DFD3]/80">
                Contact & Regional Desk
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Contact specific list channels */}
                <div className="space-y-2 text-xs text-[#2C2620]/90">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#5E7264]" />
                    <a href={`mailto:${siteContent.contactEmail}`} className="hover:underline font-mono">
                      {siteContent.contactEmail}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#5E7264]" />
                    <span className="font-mono">{siteContent.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#5E7264]" />
                    <span>Based in {siteContent.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#5E7264]" />
                    <span>{footerData?.hours}</span>
                  </div>
                </div>

                {/* Counties serving */}
                <div className="bg-[#F6F2EC] p-3 rounded-lg border border-[#E8DFD3]">
                  <span className="block text-[9px] font-mono text-[#D36B3D] uppercase font-bold mb-1.5">
                     Active Service Siting Area
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {counties.map((county, index) => (
                      <span key={index} className="bg-white text-[10px] text-[#2C2620] px-2 py-0.5 rounded font-medium border border-[#E8DFD3]/80">
                        {county}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Newsletter Subscription Card inline */}
            <div className="bg-[#F6F2EC] p-5 rounded-2xl border border-[#D36B3D]/25">
              <h5 className="text-xs uppercase font-mono font-bold text-[#D36B3D] mb-1">
                {footerData?.newsletterTitle ?? 'The Backyard Briefing'}
              </h5>
              <p className="text-xs text-[#2C2620]/75 mb-3">
                {footerData?.newsletterDescription ?? 'Stay updated with local zoning shifts and accessory grant news.'}
              </p>

              {newsSubmitted ? (
                <p className="text-xs font-mono text-[#5E7264] font-bold">
                  ✓ Enrolled successfully. Welcome aboard.
                </p>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Enter email address" 
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="flex-grow text-xs p-2.5 rounded bg-white border border-[#E8DFD3] outline-none text-[#2C2620]"
                  />
                  <button 
                    type="submit"
                    className="bg-[#D36B3D] hover:bg-[#2C2620] text-white px-4 py-2 text-xs font-mono uppercase tracking-widest font-bold rounded transition-colors"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

        {/* Small Legal base line */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-[#5E7264] font-mono">
          <p>© {new Date().getFullYear()} {siteContent.brandName} Inc. All rights reserved.</p>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <a href="#models" className="hover:text-[#D36B3D]">California AB-68 ADU Standards</a>
            <span>•</span>
            <a href="#fit-lines" className="hover:text-[#D36B3D]">Wildfire WUI Code Review</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
