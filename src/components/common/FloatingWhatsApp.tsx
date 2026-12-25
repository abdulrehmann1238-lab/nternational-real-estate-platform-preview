import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC<{ message?: string }> = ({
  message = "Hello, I'm interested in learning more about Meridian Real Estate.",
}) => {
  const url = `https://wa.me/971500000000?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp Advisory"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 bg-[#45544A] text-[#F8F7F3] px-4 py-3 rounded-full shadow-lg border border-[#B59A72]/40 hover:bg-[#242723] transition-all duration-300 group"
    >
      <MessageCircle className="w-4 h-4 text-[#B59A72]" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide">WhatsApp</span>
    </a>
  );
};
