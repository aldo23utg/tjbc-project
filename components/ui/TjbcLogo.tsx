import Image from 'next/image';

interface TjbcLogoProps {
  /** 'full' menampilkan logo monogram + teks PT. TUNAS JAYA BERSINAR CEMERLANG; 'mark' hanya monogram */
  variant?: 'full' | 'mark';
  /** Gunakan true pada permukaan yang selalu gelap (mis. Footer deep-navy) */
  inverted?: boolean;
  /** Prioritas load tinggi untuk area above-the-fold (mis. Navbar) */
  priority?: boolean;
  className?: string;
}

export default function TjbcLogo({
  variant = 'full',
  inverted = false,
  priority = false,
  className = 'h-8 w-auto',
}: TjbcLogoProps) {
  const isMark = variant === 'mark';
  const toneClass = inverted
    ? 'brightness-0 invert'
    : 'dark:brightness-0 dark:invert';

  return (
    <Image
      src={isMark ? '/logo-tjbc-mark.png' : '/logo-tjbc.png'}
      alt="PT. Tunas Jaya Bersinar Cemerlang (TJBC)"
      width={isMark ? 512 : 1863}
      height={isMark ? 512 : 460}
      priority={priority}
      className={`object-contain select-none ${toneClass} ${className}`}
    />
  );
}
