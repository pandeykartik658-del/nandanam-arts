"use client";

import { Instagram, MessageCircle, Mail } from "lucide-react";

// Reusable social blocks injected identically into both variants
const SocialLinks = () => (
  <>
    <a href="https://instagram.com/shashanknairdance" target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" title="Instagram" className="opacity-40 hover:opacity-100 transition-all duration-300 hover:scale-[1.3] group">
      <Instagram aria-hidden="true" className="w-5 h-5 stroke-[url(#divine-grad)] group-hover:stroke-[#E1306C] drop-shadow-[0_0_8px_hsl(var(--primary)/0.2)] group-hover:drop-shadow-[0_0_12px_rgba(225,48,108,0.8)] transition-all duration-300" />
    </a>
    
    <a href="mailto:shashank.k.nair@gmail.com" aria-label="Email us" title="Email" className="opacity-40 hover:opacity-100 transition-all duration-300 hover:scale-[1.3] group">
      <Mail aria-hidden="true" className="w-5 h-5 stroke-[url(#divine-grad)] group-hover:stroke-[#D44638] drop-shadow-[0_0_8px_hsl(var(--primary)/0.2)] group-hover:drop-shadow-[0_0_12px_rgba(212,70,56,0.8)] transition-all duration-300" />
    </a>
    
    <a href="https://wa.me/918762174113" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" title="WhatsApp" className="opacity-40 hover:opacity-100 transition-all duration-300 hover:scale-[1.3] group">
      <MessageCircle aria-hidden="true" className="w-5 h-5 stroke-[url(#divine-grad)] group-hover:stroke-[#25D366] drop-shadow-[0_0_8px_hsl(var(--primary)/0.2)] group-hover:drop-shadow-[0_0_12px_rgba(37,211,102,0.8)] transition-all duration-300" />
    </a>
  </>
);

const SocialSidebar = (_props: { neverSettle?: boolean }) => {
  return (
    <>
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="divine-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(330, 60%, 65%)">
              <animate attributeName="stop-color" values="hsl(330,60%,65%); hsl(280,40%,55%); hsl(320,55%,55%); hsl(330,60%,65%)" dur="6s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="hsl(320, 55%, 55%)">
              <animate attributeName="stop-color" values="hsl(320,55%,55%); hsl(330,60%,65%); hsl(280,40%,55%); hsl(320,55%,55%)" dur="6s" repeatCount="indefinite" />
            </stop>
          </linearGradient>
        </defs>
      </svg>

      <nav aria-label="Social links" className="w-full h-24 relative z-[100] flex items-center justify-center mt-8 mb-8">
        <div className="absolute inset-0 flex flex-row items-center justify-center gap-8 w-full">
          <div className="w-12 h-[1px] bg-gradient-to-r from-primary/60 to-transparent mb-0 mr-2" />
          <div className="flex flex-row gap-8 items-center justify-center">
            <SocialLinks />
          </div>
          <div className="w-12 h-[1px] bg-gradient-to-l from-primary/60 to-transparent mt-0 ml-2" />
        </div>
      </nav>
    </>
  );
};

export default SocialSidebar;

