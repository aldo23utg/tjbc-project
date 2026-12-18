import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LayoutShell from '@/components/layout/LayoutShell';
import SmoothScroller from '@/components/layout/SmoothScroller';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroller>
      <LayoutShell navbar={<Navbar />} footer={<Footer />}>
        {children}
      </LayoutShell>
    </SmoothScroller>
  );
}
