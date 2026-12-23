// ─── KAMBREL PRODUCT DEMO DECK ────────────────────────────────────────────────
// For merchants (the people who will use it): what they get, one idea per slide.
import { Welcome, Familiar, ForYou, Website, Bookings, Ship, Paid, Beacon, Customers, Pricing, RealSites, Start } from './slides.jsx';

export const KAMBREL_DEMO_SLIDES = [
  { id: 'welcome', beat: 'Welcome', Component: Welcome, autoMs: 9000, notes: 'All the apps you juggle today become one place.' },
  { id: 'familiar', beat: 'Sound familiar?', Component: Familiar, autoMs: 10000, notes: 'Let the messages pile up. Ask who has answered "how much?" at midnight.' },
  { id: 'for-you', beat: "Who it's for", Component: ForYou, autoMs: 9000, notes: 'Find their business on the grid.' },
  { id: 'website', beat: 'Your website', Component: Website, autoMs: 11000, notes: 'Same store, four looks. Switching never breaks anything.' },
  { id: 'bookings', beat: 'Bookings', Component: Bookings, autoMs: 10000, notes: 'Deposits up front means fewer no-shows.' },
  { id: 'ship', beat: 'Sell and ship', Component: Ship, autoMs: 9000, notes: 'Order, label, tracking: all in one place.' },
  { id: 'paid', beat: 'Get paid', Component: Paid, autoMs: 9000, notes: 'No Kambrel fee on paid plans. Stripe card processing still applies.' },
  { id: 'beacon', beat: 'Beacon card', Component: Beacon, autoMs: 9000, notes: 'Free forever. Show your own card on your phone.' },
  { id: 'customers', beat: 'Your customers', Component: Customers, autoMs: 9000, notes: 'Everyone who booked or bought, with their history.' },
  { id: 'pricing', beat: 'Pricing', Component: Pricing, autoMs: 9000, notes: 'Start free, upgrade when you are ready to sell.' },
  { id: 'live', beat: 'Live today', Component: RealSites, autoMs: 17000, notes: 'Real businesses running on Kambrel today.' },
  { id: 'start', beat: 'Get started', Component: Start, autoMs: 10000, notes: 'Leave the QR code up.' },
];
