import FooterSection from '../organism/FooterSection';
import NavbarComponent from '../ui/Navbar';
import { NavigationLoader } from '../motion/NavigationLoader';
import type { Dictionary } from '@/lib/dictionary';

const NAVIGATION_MENUS = [
  { key: 'produk', title: 'Produk', route: '/#produk' },
  { key: 'layanan', title: 'Layanan', route: '/#layanan' },
  { key: 'material', title: 'Material', route: '/#material' },
  { key: 'tentang', title: 'Tentang', route: '/#tentang' },
  { key: 'berita', title: 'Berita', route: '/#berita' },
  { key: 'kontak', title: 'Kontak', route: '/#kontak' },
];

export default function LayoutTemplates({
  children,
  dict,
}: {
  children: React.ReactNode;
  dict: Dictionary;
}) {
  return (
    <div className="min-h-screen w-full bg-[var(--paper)] text-[var(--ink)]">
      <NavigationLoader />
      <NavbarComponent menus={NAVIGATION_MENUS} dict={dict} />
      <main>{children}</main>
      <FooterSection />
    </div>
  );
}
