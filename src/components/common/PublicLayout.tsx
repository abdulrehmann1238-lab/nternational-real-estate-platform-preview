import React from 'react';
import { Header } from '../navigation/Header';
import { Footer } from '../navigation/Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#242723]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};
