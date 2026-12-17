import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Truck,
  PackageCheck,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
} from 'lucide-react';

// ============================================================================
// BRAND CONFIGURATION
// ============================================================================
const BRAND = {
  wordmark: 'Shaikh&Bake',
  handle: '@shaikhbake.nj',
  instagramUrl: 'https://www.instagram.com/shaikhbake.nj/',
  tiktokUrl: 'https://www.tiktok.com/@shaikhbake.nj',
  location: 'Bergen County, New Jersey, USA',
};

const buildOrderUrl = (message: string) =>
  `${BRAND.instagramUrl}?text=${encodeURIComponent(message)}`;

// ============================================================================
// MENU, FLAVORS & GALLERY DATA (Replace demo photography with brand photos)
// ============================================================================
type MenuTab = 'Custom Cakes' | 'Sweet Treats' | 'Specialty Desserts';

interface ProductItem {
  id: string;
  name: string;
  category: MenuTab;
  description: string;
  image: string;
}

const CUSTOM_CAKES: ProductItem[] = [
  {
    id: 'tiered-cakes',
    name: 'Custom Tiered Cakes',
    category: 'Custom Cakes',
    description: 'Sculpted multi-tier centerpieces crafted for weddings, milestones, and grand gatherings.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'vintage-cakes',
    name: 'Vintage Cakes',
    category: 'Custom Cakes',
    description: 'Ornate piping details and timeless patisserie elegance tailored to your palette.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'heart-cakes',
    name: 'Heart Cakes',
    category: 'Custom Cakes',
    description: 'Romantic heart-shaped cakes finished with delicate buttercream and celebratory charm.',
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'bento-cakes',
    name: 'Bento Cakes',
    category: 'Custom Cakes',
    description: 'Charming mini keepsake cakes ideal for intimate surprises and personal gifting.',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'drip-cakes',
    name: 'Drip Cakes',
    category: 'Custom Cakes',
    description: 'Glossy chocolate or caramel drips paired with lush toppings and vibrant accents.',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'letter-cakes',
    name: 'Letter Cakes',
    category: 'Custom Cakes',
    description: 'Initials and numbers styled with piped cream, berries, and festive flourishes.',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cupcakes',
    name: 'Cupcakes',
    category: 'Custom Cakes',
    description: 'Swirled gourmet cupcakes designed for parties, showers, and dessert tables.',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pull-apart-cupcakes',
    name: 'Pull-Apart Cupcake Cakes',
    category: 'Custom Cakes',
    description: 'A cohesive picture-made from individual cupcakes—easy to share and serve.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80',
  },
];

const SWEET_TREATS: ProductItem[] = [
  {
    id: 'brownies',
    name: 'Brownies',
    category: 'Sweet Treats',
    description: 'Rich, fudgy squares baked for deep chocolate lovers.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cookies',
    name: 'Cookies',
    category: 'Sweet Treats',
    description: 'Generous bakery-style cookies with soft centers and crisp edges.',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dessert-shooters',
    name: 'Dessert Shooters',
    category: 'Sweet Treats',
    description: 'Bite-sized layered cups ideal for effortless event grazing.',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dessert-cups',
    name: 'Dessert Cups',
    category: 'Sweet Treats',
    description: 'Indulgent individual cups layered with cream, sponge, and sweet accents.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mini-apple-pies',
    name: 'Mini Apple Pies',
    category: 'Sweet Treats',
    description: 'Warm spiced apple filling tucked inside flaky golden pastry.',
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'rice-krispies',
    name: 'Rice Krispies Treats',
    category: 'Sweet Treats',
    description: 'Nostalgic marshmallow crunch elevated with boutique finishing touches.',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-strawberries',
    name: 'Chocolate-Covered Strawberries',
    category: 'Sweet Treats',
    description: 'Fresh berries dipped in smooth chocolate for celebratory gifting.',
    image: 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-pretzels',
    name: 'Chocolate-Covered Pretzels',
    category: 'Sweet Treats',
    description: 'Salty crunch coated in velvety chocolate for sweet-and-savory balance.',
    image: 'https://images.unsplash.com/photo-1582716401301-b2407dc7563d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-oreos',
    name: 'Chocolate-Covered Oreos',
    category: 'Sweet Treats',
    description: 'Classic cookies enrobed in chocolate and styled for special occasions.',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'choc-dates',
    name: 'Chocolate-Covered Dates',
    category: 'Sweet Treats',
    description: 'Naturally sweet dates paired with rich chocolate for gatherings and Eid.',
    image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=900&q=80',
  },
];

const FLAVOR_INSPIRATIONS = [
  'Biscoff',
  'Dubai Chocolate',
  'Tres Leches',
  'Gulab Jamun',
  'Ras Malai',
  'Rose',
  'Mango',
  "S'mores",
  'Matcha',
  'Churro Cheesecake',
];

const CAKE_BASES = ['Vanilla', 'Chocolate', 'Red Velvet', 'Chiffon'];

const FEATURED_FLAVORS = [
  {
    tag: '01 · SIGNATURE INDULGENCE',
    title: 'The Dubai Indulgence',
    subtitle: 'Dubai Chocolate Inspiration',
    description:
      'A luxurious dessert-inspired experience for those who love rich chocolate flavors.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1100&q=80',
    reverse: false,
  },
  {
    tag: '02 · HERITAGE & CHARM',
    title: 'The South Asian Classic',
    subtitle: 'Gulab Jamun & Ras Malai Inspirations',
    description:
      'A beautiful celebration of familiar South Asian dessert inspirations.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1100&q=80',
    reverse: true,
  },
  {
    tag: '03 · WARM & SPICED',
    title: 'The Biscoff Dream',
    subtitle: 'Caramelized Biscuit Inspiration',
    description:
      'An irresistible choice for lovers of indulgent, caramelized biscuit-inspired desserts.',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=1100&q=80',
    reverse: false,
  },
  {
    tag: '04 · FRESH & VIBRANT',
    title: 'The Berry Moment',
    subtitle: 'Strawberry-Inspired Celebrations',
    description:
      'A beautiful, strawberry-inspired sweet experience made for picture-perfect celebrations.',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1100&q=80',
    reverse: true,
  },
];

const CUSTOM_EXAMPLES = [
  {
    label: 'Elegant Wedding Cakes',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Vintage Heart Cakes',
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Minimalist Birthday Cakes',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Tiered Celebration Cakes',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Bento Cakes',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=800&q=80',
  },
  {
    label: 'Custom Themed Cakes',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=800&q=80',
  },
];

interface GalleryPhoto {
  id: string;
  caption: string;
  tag: string;
  url: string;
  aspect: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'p1',
    caption: 'Custom birthday cake design (Demo image)',
    tag: 'Birthday Cakes',
    url: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'p2',
    caption: 'Vintage heart cake styling (Demo image)',
    tag: 'Vintage Heart Cakes',
    url: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p3',
    caption: 'Chocolate-covered strawberries (Demo image)',
    tag: 'Strawberries',
    url: 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'p4',
    caption: 'Layered dessert cups (Demo image)',
    tag: 'Dessert Cups',
    url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-square',
  },
  {
    id: 'p5',
    caption: 'Rich brownies & cookies (Demo image)',
    tag: 'Brownies & Cookies',
    url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'p6',
    caption: 'South Asian dessert inspiration (Demo image)',
    tag: 'South Asian Inspired',
    url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'p7',
    caption: 'Cupcake arrangement (Demo image)',
    tag: 'Cupcakes',
    url: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'p8',
    caption: 'Celebration dessert table spread (Demo image)',
    tag: 'Celebration Platters',
    url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
    aspect: 'aspect-[4/3]',
  },
];

const EVENT_OCCASIONS = [
  'Weddings',
  'Birthdays',
  'Engagements',
  'Baby Showers',
  'Eid Celebrations',
  'Family Gatherings',
  'Special Events',
  'Dessert Tables',
];

// Custom Social Icons (avoids Lucide v1 removed brand icons)
const InstagramIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TikTokIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const BotanicalFlourish = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16 3c1.6 4.2 4.8 7.4 9 9-4.2 1.6-7.4 4.8-9 9-1.6-4.2-4.8-7.4-9-9 4.2-1.6 7.4-4.8 9-9zm9 17c.8 2 2.4 3.6 4.4 4.4-2 .8-3.6 2.4-4.4 4.4-.8-2-2.4-3.6-4.4-4.4 2-.8 3.6-2.4 4.4-4.4z" />
  </svg>
);

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState<MenuTab>('Custom Cakes');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedQuickMsg, setCopiedQuickMsg] = useState(false);

  // Custom Cake Enquiry State
  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('Birthday');
  const [servings, setServings] = useState('');
  const [cakeStyle, setCakeStyle] = useState('Vintage Cake');
  const [flavorPref, setFlavorPref] = useState('');
  const [designNotes, setDesignNotes] = useState('');
  const [handoffPrepared, setHandoffPrepared] = useState(false);
  const [generatedDmText, setGeneratedDmText] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const summary = [
      `Hello Shaikh&Bake! I'd love to design a custom cake.`,
      customerName ? `Name: ${customerName}` : null,
      contactInfo ? `Contact: ${contactInfo}` : null,
      eventDate ? `Event Date: ${eventDate}` : null,
      `Event Type: ${eventType}`,
      servings ? `Estimated Servings: ${servings}` : null,
      `Preferred Style: ${cakeStyle}`,
      flavorPref ? `Flavor / Base Idea: ${flavorPref}` : null,
      designNotes ? `Design Notes: ${designNotes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setGeneratedDmText(summary);
    setHandoffPrepared(true);
    window.open(buildOrderUrl(summary), '_blank', 'noopener,noreferrer');
  };

  const quickOrderMessage =
    "Hello Shaikh&Bake! I'd love to place an order. My event date is [date], I'm interested in [cake/dessert], and I need approximately [number] servings. Could you please share availability and pricing?";

  const handleCopyQuickMessage = async () => {
    try {
      await navigator.clipboard.writeText(quickOrderMessage);
      setCopiedQuickMsg(true);
      setTimeout(() => setCopiedQuickMsg(false), 2500);
    } catch {
      setCopiedQuickMsg(false);
    }
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Events', href: '#events' },
    { label: 'Contact', href: '#contact' },
  ];

  const menuTabs: MenuTab[] = ['Custom Cakes', 'Sweet Treats', 'Specialty Desserts'];

  return (
    <div className="min-h-screen bg-[#FAF5EF] text-[#402820] overflow-x-clip">
      {/* =================================================================
          2. NAVIGATION BAR
      ================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-[#FAF5EF]/95 backdrop-blur-md border-b border-[#E9C5C4]/60 py-3.5 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
          <a
            href="#home"
            className={`font-serif text-2xl md:text-3xl font-medium tracking-tight transition-colors ${
              scrolled ? 'text-[#402820]' : 'text-white'
            }`}
          >
            {BRAND.wordmark}
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-xs uppercase tracking-[0.2em] transition-colors hover:text-[#B94B50] ${
                  scrolled ? 'text-[#402820]/85' : 'text-white/90'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3.5">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shaikh&Bake on Instagram"
              className={`p-2 rounded-full transition-colors hover:text-[#B94B50] ${
                scrolled ? 'text-[#402820]' : 'text-white'
              }`}
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={BRAND.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shaikh&Bake on TikTok"
              className={`p-2 rounded-full transition-colors hover:text-[#B94B50] ${
                scrolled ? 'text-[#402820]' : 'text-white'
              }`}
            >
              <TikTokIcon className="w-4 h-4" />
            </a>
            <a
              href={buildOrderUrl(quickOrderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[11px] uppercase tracking-[0.22em] px-5 py-2.5 transition-all duration-300 font-medium ${
                scrolled
                  ? 'bg-[#402820] text-[#FAF5EF] hover:bg-[#B94B50]'
                  : 'bg-white text-[#402820] hover:bg-[#F1E6DA]'
              }`}
            >
              Order Now
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className={`lg:hidden p-2 transition-colors ${
              scrolled ? 'text-[#402820]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#FAF5EF] border-b border-[#E9C5C4] overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col items-center gap-5">
                {navLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-xs uppercase tracking-[0.22em] text-[#402820] hover:text-[#B94B50]"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="flex items-center gap-4 pt-1">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2 bg-[#F1E6DA] text-[#402820]"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={BRAND.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="p-2 bg-[#F1E6DA] text-[#402820]"
                  >
                    <TikTokIcon className="w-4 h-4" />
                  </a>
                </div>
                <a
                  href={buildOrderUrl(quickOrderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="px-8 py-3 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.22em]"
                >
                  Order Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =================================================================
          3. HERO SECTION — FIRST IMPRESSION
      ================================================================== */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1920&q=85"
            alt="Luxurious custom celebration cake with chocolate and frosting details"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2B1B17]/60 via-[#2B1B17]/45 to-[#2B1B17]/70" />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white pt-24 pb-16">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="text-[11px] md:text-xs uppercase tracking-[0.3em] text-[#E9C5C4] mb-6"
          >
            Crafted with Love · Always 100% Halal
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3 }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal leading-[1.06] mb-7"
          >
            Made for Moments
            <br />
            <span className="italic text-[#F1E6DA]">Worth Celebrating.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="text-sm sm:text-base md:text-lg text-[#FAF5EF]/90 font-light max-w-xl mx-auto leading-relaxed mb-10"
          >
            From dreamy custom cakes to irresistible little treats, every creation is made to make
            your sweetest moments unforgettable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <a
              href="#menu"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#FAF5EF] text-[#402820] text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#E9C5C4] transition-colors duration-300"
            >
              Explore Our Menu
            </a>
            <a
              href="#custom-cake"
              className="w-full sm:w-auto px-8 py-3.5 border border-[#D6B98C] text-white text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#B94B50] hover:border-[#B94B50] transition-colors duration-300"
            >
              Create Your Custom Cake
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="text-[11px] uppercase tracking-[0.24em] text-[#F1E6DA]/80"
          >
            Custom desserts · Delivery &amp; pickup · Bergen County, NJ
          </motion.p>
        </div>

        <motion.a
          href="#story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.05 }}
          aria-label="Scroll to Brand Story"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/75 hover:text-white flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.a>
      </section>

      {/* =================================================================
          4. BRAND STORY
      ================================================================== */}
      <section id="story" className="py-24 md:py-32 px-5 md:px-10 bg-[#FAF5EF]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="aspect-[4/5] overflow-hidden bg-[#F1E6DA]">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
                alt="Handcrafted cake decorating and dessert artistry"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-4">
              The Story Behind the Sweetness
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.12] text-[#402820] mb-6">
              Made with Heart.
              <br />
              <span className="italic">Created to Be Shared.</span>
            </h2>
            <p className="text-base text-[#402820]/80 font-light leading-relaxed mb-5">
              At Shaikh&amp;Bake, every dessert is an opportunity to bring people together. From
              custom celebration cakes to little treats worth sharing, we put creativity, care, and
              attention into every order.
            </p>
            <p className="font-serif italic text-xl text-[#402820] mb-8">
              Thoughtfully created by Mahenoor and Rahima, Shaikh&amp;Bake brings beautiful
              desserts and meaningful moments together.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-[#D6B98C]/50 mb-8">
              {['Handcrafted with Care', '100% Halal', 'Made for Celebrations'].map((v) => (
                <div key={v} className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#B94B50] shrink-0" />
                  <span className="font-serif text-base text-[#402820]">{v}</span>
                </div>
              ))}
            </div>

            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#402820] hover:text-[#B94B50] transition-colors group"
            >
              <span className="border-b border-[#402820] group-hover:border-[#B94B50] pb-1">
                Get to Know Us
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =================================================================
          5. SIGNATURE MENU — MAIN PRODUCT SHOWCASE
      ================================================================== */}
      <section id="menu" className="py-24 md:py-32 px-5 md:px-10 bg-[#F1E6DA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
              Signature Menu
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#402820] mb-3">
              A Little Something for <span className="italic">Every Sweet Tooth.</span>
            </h2>
            <p className="text-sm md:text-base text-[#402820]/75 font-light">
              Explore custom creations, irresistible treats, and desserts made for sharing.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-8 mb-14 border-b border-[#D6B98C]/60 pb-4">
            {menuTabs.map((tab) => {
              const active = activeMenuTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveMenuTab(tab)}
                  className={`relative text-xs uppercase tracking-[0.22em] pb-2 transition-colors ${
                    active
                      ? 'text-[#402820] font-semibold'
                      : 'text-[#402820]/60 hover:text-[#402820]'
                  }`}
                >
                  {tab}
                  {active && (
                    <motion.div
                      layoutId="activeShaikhTab"
                      className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#B94B50]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Category A: Custom Cakes */}
          {activeMenuTab === 'Custom Cakes' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {CUSTOM_CAKES.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#E9C5C4]/50 flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[4/4] overflow-hidden bg-[#FAF5EF]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-2xl text-[#402820] mb-1.5">{item.name}</h3>
                      <p className="text-xs text-[#402820]/75 font-light leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <a
                      href={buildOrderUrl(
                        `Hello Shaikh&Bake! I'd love to inquire about ordering a "${item.name}". Could you please share availability and details?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#B94B50] hover:text-[#402820] font-medium transition-colors"
                    >
                      <span>Inquire to Order</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Category B: Sweet Treats */}
          {activeMenuTab === 'Sweet Treats' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {SWEET_TREATS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#E9C5C4]/50 flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-square overflow-hidden bg-[#FAF5EF]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif text-xl text-[#402820] mb-1">{item.name}</h3>
                      <p className="text-xs text-[#402820]/75 font-light leading-relaxed mb-3">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <a
                      href={buildOrderUrl(
                        `Hello Shaikh&Bake! I'd love to inquire about "${item.name}". Could you please share availability?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#B94B50] hover:text-[#402820] font-medium"
                    >
                      <span>Inquire to Order</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Category C: Specialty Desserts */}
          {activeMenuTab === 'Specialty Desserts' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-white border border-[#E9C5C4]/60 p-8 md:p-10">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#B94B50] font-medium mb-2">
                  Flavor Inspirations
                </p>
                <h3 className="font-serif text-3xl text-[#402820] mb-6">
                  Creative Dessert &amp; Cake Flavors
                </h3>
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {FLAVOR_INSPIRATIONS.map((flavor) => (
                    <a
                      key={flavor}
                      href={buildOrderUrl(
                        `Hello Shaikh&Bake! I'm interested in the "${flavor}" flavor inspiration—could you share what's currently available?`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#FAF5EF] border border-[#D6B98C]/60 text-xs uppercase tracking-[0.16em] text-[#402820] hover:bg-[#E9C5C4]/50 hover:border-[#B94B50] transition-colors"
                    >
                      {flavor}
                    </a>
                  ))}
                </div>

                <p className="text-[11px] uppercase tracking-[0.24em] text-[#B94B50] font-medium mb-2">
                  Classic Cake Bases
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {CAKE_BASES.map((base) => (
                    <span
                      key={base}
                      className="px-4 py-1.5 bg-[#F1E6DA] text-xs uppercase tracking-[0.18em] text-[#402820]"
                    >
                      {base}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FAF5EF] border border-[#D6B98C]/60 p-8 md:p-10">
                <h4 className="font-serif text-2xl text-[#402820] mb-3">
                  Availability &amp; Custom Pairing
                </h4>
                <p className="text-sm text-[#402820]/80 font-light leading-relaxed mb-6">
                  These represent menu and flavor inspirations rather than guaranteed daily stock.
                  Message us on Instagram to confirm availability for your celebration date.
                </p>
                <a
                  href={buildOrderUrl(
                    "Hello Shaikh&Bake! I'd love to check specialty flavor availability for my upcoming celebration."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.2em] hover:bg-[#B94B50] transition-colors"
                >
                  <span>Inquire to Order</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          <p className="text-center text-xs text-[#402820]/65 font-light mt-10 max-w-xl mx-auto">
            Menu items and flavor inspirations are subject to availability; please confirm details
            and pricing directly with Shaikh&amp;Bake when ordering.
          </p>
        </div>
      </section>

      {/* =================================================================
          6. FEATURED SIGNATURE FLAVORS
      ================================================================== */}
      <section className="py-24 md:py-32 px-5 md:px-10 bg-[#FAF5EF]">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
              Signature Flavors
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#402820]">
              Curated <span className="italic">Flavor Experiences</span>
            </h2>
          </div>

          {FEATURED_FLAVORS.map((feat) => (
            <div
              key={feat.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8 }}
                className={`lg:col-span-7 overflow-hidden bg-[#F1E6DA] ${
                  feat.reverse ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={feat.image}
                    alt={feat.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: 0.12 }}
                className={`lg:col-span-5 ${feat.reverse ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#B94B50] mb-3">
                  {feat.tag}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-[#402820] mb-1.5">
                  {feat.title}
                </h3>
                <p className="font-serif italic text-lg text-[#402820]/65 mb-5">{feat.subtitle}</p>
                <p className="text-sm md:text-base text-[#402820]/80 font-light leading-relaxed mb-7">
                  {feat.description}
                </p>
                <a
                  href={buildOrderUrl(
                    `Hello Shaikh&Bake! I'd love to ask about "${feat.title}" (${feat.subtitle}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#402820] hover:text-[#B94B50] border-b border-[#402820] hover:border-[#B94B50] pb-1 transition-colors"
                >
                  <span>Ask About This Flavor</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* =================================================================
          7. CUSTOM CAKE EXPERIENCE & ENQUIRY FORM
      ================================================================== */}
      <section id="custom-cake" className="py-24 md:py-32 px-5 md:px-10 bg-[#F1E6DA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
              Bespoke Orders
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#402820] mb-4">
              Your Vision. <span className="italic">Our Sweetest Creation.</span>
            </h2>
            <p className="text-sm md:text-base text-[#402820]/80 font-light leading-relaxed">
              Whether it&apos;s a birthday, wedding, engagement, or a celebration just because,
              let&apos;s create a dessert that feels uniquely yours.
            </p>
          </div>

          {/* Visual Examples Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
            {CUSTOM_EXAMPLES.map((ex) => (
              <div key={ex.label} className="bg-white border border-[#E9C5C4]/50">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={ex.image}
                    alt={ex.label}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="p-2.5 text-[11px] uppercase tracking-[0.14em] text-center text-[#402820]">
                  {ex.label}
                </p>
              </div>
            ))}
          </div>

          {/* Functional Enquiry Interface */}
          <div className="max-w-4xl mx-auto bg-white border border-[#D6B98C]/60 p-8 md:p-12 shadow-sm">
            <div className="mb-8">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#B94B50] font-medium mb-2">
                Custom Cake Enquiry
              </p>
              <h3 className="font-serif text-3xl text-[#402820]">Design Your Custom Cake</h3>
            </div>

            <form onSubmit={handleEnquirySubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Customer Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Email or Preferred Contact
                </label>
                <input
                  type="text"
                  required
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="@yourhandle or email"
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Event Date
                </label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Event Type
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                >
                  {[
                    'Birthday',
                    'Wedding',
                    'Engagement',
                    'Baby Shower',
                    'Eid Celebration',
                    'Family Gathering',
                    'Other Celebration',
                  ].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Estimated Serving Count
                </label>
                <input
                  type="text"
                  value={servings}
                  onChange={(e) => setServings(e.target.value)}
                  placeholder="e.g. 20–25 servings"
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Preferred Cake Style
                </label>
                <select
                  value={cakeStyle}
                  onChange={(e) => setCakeStyle(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                >
                  {CUSTOM_CAKES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Flavor Preference
                </label>
                <input
                  type="text"
                  value={flavorPref}
                  onChange={(e) => setFlavorPref(e.target.value)}
                  placeholder="e.g. Biscoff, Dubai Chocolate, Ras Malai, Vanilla with Chocolate base"
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-[0.16em] mb-2">
                  Design Inspiration or Special Requests
                </label>
                <textarea
                  rows={4}
                  value={designNotes}
                  onChange={(e) => setDesignNotes(e.target.value)}
                  placeholder="Share color palettes, piping styles, message wording, or inspiration ideas..."
                  className="w-full px-4 py-3 bg-[#FAF5EF] border border-[#E9C5C4] text-sm text-[#402820] focus:outline-none focus:border-[#B94B50]"
                />
              </div>

              <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#402820]/70 font-light max-w-md">
                  Submitting prepares your enquiry handoff for Instagram DM. Final pricing,
                  availability, and lead times must be confirmed directly with Shaikh&amp;Bake.
                </p>
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.22em] hover:bg-[#B94B50] transition-colors shrink-0"
                >
                  Design Your Custom Cake
                </button>
              </div>
            </form>

            {handoffPrepared && (
              <div className="mt-8 p-6 bg-[#FAF5EF] border border-[#D6B98C]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B94B50] font-semibold mb-2">
                  Instagram DM Handoff Ready (Order Not Yet Confirmed)
                </p>
                <pre className="whitespace-pre-wrap text-xs text-[#402820] font-sans mb-4">
                  {generatedDmText}
                </pre>
                <a
                  href={buildOrderUrl(generatedDmText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.2em] hover:bg-[#B94B50]"
                >
                  <span>Open Instagram DM</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================
          8. THE DESSERT GALLERY
      ================================================================== */}
      <section id="gallery" className="py-24 md:py-32 px-5 md:px-10 bg-[#FAF5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
              Lookbook
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#402820] mb-3">
              A Feast for <span className="italic">the Eyes.</span>
            </h2>
            <p className="text-sm md:text-base text-[#402820]/75 font-light">
              Every swirl, layer, and little detail tells a sweet story.
            </p>
          </div>

          <div className="columns-2 md:columns-4 gap-4 md:gap-5 space-y-4 md:space-y-5">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full overflow-hidden bg-[#F1E6DA] break-inside-avoid text-left focus:outline-none focus:ring-2 focus:ring-[#B94B50]"
              >
                <div className={`${photo.aspect} w-full overflow-hidden`}>
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-[#2B1B17]/0 group-hover:bg-[#2B1B17]/40 transition-colors duration-300 flex items-end p-3.5">
                  <span className="text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    {photo.tag}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-14">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.22em] hover:bg-[#B94B50] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              Explore Our Instagram
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. EVENTS & CELEBRATIONS
      ================================================================== */}
      <section id="events" className="py-24 md:py-32 px-5 md:px-10 bg-[#F1E6DA]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
            Celebrations
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#402820] mb-4">
            Sweeten Every <span className="italic">Celebration.</span>
          </h2>
          <p className="text-sm md:text-base text-[#402820]/80 font-light max-w-2xl mx-auto leading-relaxed mb-12">
            From intimate celebrations to unforgettable gatherings, add something special to your
            occasion with custom desserts and beautiful cake creations.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {EVENT_OCCASIONS.map((occasion) => (
              <div
                key={occasion}
                className="bg-white border border-[#E9C5C4]/60 py-6 px-4 text-center"
              >
                <p className="font-serif text-xl text-[#402820]">{occasion}</p>
              </div>
            ))}
          </div>

          <a
            href={buildOrderUrl(
              "Hello Shaikh&Bake! I'd love to discuss desserts for an upcoming event or celebration."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-9 py-4 border border-[#402820] text-xs uppercase tracking-[0.22em] text-[#402820] hover:bg-[#402820] hover:text-[#FAF5EF] transition-colors"
          >
            <span>Discuss Your Event</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* =================================================================
          10. HALAL PROMISE
      ================================================================== */}
      <section className="py-24 px-5 md:px-10 bg-[#FAF5EF] border-y border-[#D6B98C]/40">
        <div className="max-w-3xl mx-auto text-center">
          <BotanicalFlourish className="w-7 h-7 text-[#B94B50] mx-auto mb-5" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
            Sweetness You Can Feel Good About.
          </p>
          <h2 className="font-serif text-5xl md:text-6xl text-[#402820] tracking-wide mb-5">
            100% HALAL
          </h2>
          <p className="text-sm md:text-base text-[#402820]/80 font-light leading-relaxed max-w-xl mx-auto">
            Shaikh&amp;Bake proudly identifies its offerings as 100% halal, so you can enjoy every
            celebration with confidence.
          </p>
        </div>
      </section>

      {/* =================================================================
          11. HOW TO ORDER
      ================================================================== */}
      <section className="py-24 md:py-32 px-5 md:px-10 bg-[#FAF5EF]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
              Simple Process
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#402820]">
              Your Sweet Order <span className="italic">Starts Here.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">
            {[
              {
                num: '01',
                title: 'Get Inspired',
                desc: 'Explore the menu, discover flavor ideas, and save your favorite cake designs.',
              },
              {
                num: '02',
                title: 'Send Us a DM',
                desc: 'Message Shaikh&Bake on Instagram with your event date, preferred dessert, serving count, and inspiration photos.',
              },
              {
                num: '03',
                title: 'Confirm Your Order',
                desc: 'Discuss pricing, availability, delivery or pickup, and final order details directly with the team.',
              },
            ].map((step) => (
              <div key={step.num} className="border-t border-[#D6B98C] pt-7">
                <span className="font-serif text-3xl text-[#B94B50] block mb-3">{step.num}</span>
                <h3 className="text-xs uppercase tracking-[0.22em] font-semibold mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#402820]/75 font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto bg-[#F1E6DA] border border-[#E9C5C4] p-6 md:p-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#402820]/70 mb-2">
              Sample Enquiry Template
            </p>
            <p className="font-serif italic text-lg text-[#402820] mb-5">
              &ldquo;{quickOrderMessage}&rdquo;
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={buildOrderUrl(quickOrderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.22em] hover:bg-[#B94B50] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                Order Through Instagram
              </a>
              <button
                type="button"
                onClick={handleCopyQuickMessage}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-[#D6B98C] text-xs uppercase tracking-[0.18em] text-[#402820] hover:border-[#B94B50]"
              >
                {copiedQuickMsg ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#B94B50]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          12. DELIVERY & PICKUP
      ================================================================== */}
      <section className="py-24 px-5 md:px-10 bg-[#F1E6DA]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
              {BRAND.location}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#402820]">
              Made with Love. <span className="italic">Ready for Your Celebration.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border border-[#E9C5C4]/60 p-8 md:p-10">
              <Truck className="w-6 h-6 text-[#B94B50] mb-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-semibold mb-3">Delivery</h3>
              <p className="text-sm text-[#402820]/80 font-light leading-relaxed">
                Delivery is available in the Shaikh&amp;Bake service area. Contact us to confirm
                delivery availability and arrangements for your location.
              </p>
            </div>

            <div className="bg-white border border-[#E9C5C4]/60 p-8 md:p-10">
              <PackageCheck className="w-6 h-6 text-[#B94B50] mb-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-semibold mb-3">Pickup</h3>
              <p className="text-sm text-[#402820]/80 font-light leading-relaxed">
                Pickup is also available. Message us directly to coordinate your order collection.
              </p>
            </div>
          </div>

          <div className="text-center">
            <a
              href={buildOrderUrl(
                "Hello Shaikh&Bake! I'd like to check order availability for delivery or pickup in Bergen County, NJ."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-9 py-4 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.22em] hover:bg-[#B94B50] transition-colors"
            >
              <span>Check Order Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          13. SOCIAL MEDIA SECTION
      ================================================================== */}
      <section className="py-24 px-5 md:px-10 bg-[#FAF5EF]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
              {BRAND.handle}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#402820] mb-3">
              Follow the <span className="italic">Sweetness.</span>
            </h2>
            <p className="text-sm md:text-base text-[#402820]/75 font-light">
              Discover our latest creations, behind-the-scenes moments, and dessert inspiration.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {GALLERY_PHOTOS.slice(0, 4).map((item) => (
              <a
                key={item.id}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square overflow-hidden bg-[#F1E6DA] group block"
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.2em] hover:bg-[#B94B50] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram {BRAND.handle}</span>
            </a>
            <a
              href={BRAND.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-[#402820] text-[#402820] text-xs uppercase tracking-[0.2em] hover:bg-[#402820] hover:text-[#FAF5EF] transition-colors"
            >
              <TikTokIcon className="w-4 h-4" />
              <span>TikTok {BRAND.handle}</span>
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          14. CONTACT & ORDERING SECTION
      ================================================================== */}
      <section id="contact" className="py-24 md:py-32 px-5 md:px-10 bg-[#F1E6DA]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B94B50] font-medium mb-3">
            Connect With Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#402820] mb-4">
            Let&apos;s Make Something <span className="italic">Delicious.</span>
          </h2>
          <p className="text-sm md:text-base text-[#402820]/80 font-light max-w-lg mx-auto mb-12">
            Planning a birthday, wedding, gathering, or simply craving something sweet? We&apos;d
            love to hear about it.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-[#D6B98C] mb-12 text-sm">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B94B50] mb-1">Location</p>
              <p className="font-medium">{BRAND.location}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B94B50] mb-1">Ordering</p>
              <p className="font-medium">Instagram DM</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B94B50] mb-1">
                Fulfillment
              </p>
              <p className="font-medium">Delivery &amp; Pickup</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B94B50] mb-1">Dietary</p>
              <p className="font-medium">100% Halal</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#402820] text-[#FAF5EF] text-xs uppercase tracking-[0.22em] hover:bg-[#B94B50] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              Message on Instagram
            </a>
            <a
              href={BRAND.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#402820] text-[#402820] text-xs uppercase tracking-[0.22em] hover:bg-[#402820] hover:text-[#FAF5EF] transition-colors"
            >
              <TikTokIcon className="w-4 h-4" />
              Follow on TikTok
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          15. FOOTER (#2B1B17)
      ================================================================== */}
      <footer className="bg-[#2B1B17] text-[#FAF5EF] pt-18 pb-10 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-14 border-b border-[#FAF5EF]/15">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-serif text-3xl tracking-tight">{BRAND.wordmark}</span>
                <BotanicalFlourish className="w-4 h-4 text-[#E9C5C4]" />
              </div>
              <p className="text-sm text-[#F1E6DA]/80 font-light max-w-xs leading-relaxed">
                Handcrafted desserts. Beautiful celebrations. Sweet memories.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D6B98C] mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm text-[#FAF5EF]/80 font-light">
                {navLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="hover:text-[#E9C5C4] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D6B98C] mb-4">
                Boutique Info
              </p>
              <ul className="space-y-2 text-sm text-[#FAF5EF]/80 font-light">
                <li>{BRAND.location}</li>
                <li>Delivery and pickup available</li>
                <li>100% Halal</li>
                <li className="pt-2 flex items-center gap-4">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E9C5C4] hover:underline"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Instagram {BRAND.handle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E9C5C4] hover:underline"
                  >
                    <TikTokIcon className="w-4 h-4" />
                    <span>TikTok {BRAND.handle}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EF]/60">
            <p>© 2026 Shaikh&amp;Bake. Made with love.</p>
            <span>Bergen County, NJ · 100% Halal</span>
          </div>
        </div>
      </footer>

      {/* =================================================================
          LIGHTBOX MODAL
      ================================================================== */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] bg-[#2B1B17]/95 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close Gallery Lightbox"
              className="absolute top-5 right-5 text-white/80 hover:text-white p-2"
            >
              <X className="w-7 h-7" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (prev) => (prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                );
              }}
              aria-label="Previous Image"
              className="absolute left-3 md:left-8 text-white/80 hover:text-white p-2"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl max-h-[85vh] flex flex-col items-center"
            >
              <img
                src={GALLERY_PHOTOS[lightboxIndex].url}
                alt={GALLERY_PHOTOS[lightboxIndex].caption}
                className="max-h-[75vh] w-auto object-contain"
              />
              <p className="text-xs text-[#F1E6DA] mt-3 tracking-wide">
                {GALLERY_PHOTOS[lightboxIndex].caption}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length)
                );
              }}
              aria-label="Next Image"
              className="absolute right-3 md:right-8 text-white/80 hover:text-white p-2"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;