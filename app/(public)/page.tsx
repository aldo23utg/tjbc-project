import HeroSection from '@/components/sections/landing-page/HeroSection';
import VisiMisiSection from '@/components/sections/landing-page/VisiMisiSection';
import LayananSection from '@/components/sections/landing-page/LayananSection';
import PortofolioSection from '@/components/sections/landing-page/PortofolioSection';
import KarirSection from '@/components/sections/landing-page/KarirSection';
import ContactSection from '@/components/sections/landing-page/ContactSection';
import { WhatsAppIcon } from '@/components/ui/icons';

export const dynamic = 'force-static';

export default function LandingPage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <VisiMisiSection />
      <LayananSection />
      <PortofolioSection />
      <KarirSection />
      <ContactSection />

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href="https://wa.me/6281294007820"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Konsultasi via WhatsApp TJBC"
          title="WhatsApp TJBC"
          className="inline-flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-all duration-state-change hover:bg-[#1EBE5D] hover:scale-105 active:scale-95"
        >
          <WhatsAppIcon className="w-6 h-6" aria-hidden="true" />
        </a>
      </div>
    </main>
  );
}
