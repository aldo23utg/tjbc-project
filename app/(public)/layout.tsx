import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LayoutShell from '@/components/layout/LayoutShell';
import SmoothScroller from '@/components/layout/SmoothScroller';
import { getSiteContent } from '@/lib/cms/server';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const landingContent = await getSiteContent('landing');

  return (
    <SmoothScroller>
      <LayoutShell
        navbar={<Navbar />}
        footer={<Footer kontak={landingContent.kontak} />}
      >
        {children}
      </LayoutShell>
    </SmoothScroller>
  );
}
