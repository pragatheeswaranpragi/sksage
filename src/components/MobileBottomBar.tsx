import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { EDITORIAL_EASE } from './SectionReveal';

interface MobileBottomBarProps {
  currentPath: string;
  onOpenQuickBooking: () => void;
}

export default function MobileBottomBar({
  currentPath,
  onOpenQuickBooking,
}: MobileBottomBarProps) {
  const isContactPage = currentPath === '/contact';

  const handleBookClick = () => {
    if (isContactPage) {
      const formEl = document.getElementById('booking-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    onOpenQuickBooking();
  };

  return (
    <motion.nav
      aria-label="Mobile quick actions"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pointer-events-none"
    >
      <div className="pointer-events-auto max-w-md mx-auto grid grid-cols-12 gap-1.5 items-center p-1.5 rounded-[22px] bg-white/86 backdrop-blur-2xl backdrop-saturate-180 border border-black/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.11)]">
        <motion.a
          whileTap={{ scale: 0.94 }}
          href={CLINIC_INFO.phoneHref}
          className="col-span-3 min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#F5F5F7]/90 text-[#1D1D1F] hover:text-[#4B5563] transition-colors text-[10px] font-semibold tracking-tight"
          aria-label="Call Sage Hair and Skin Clinic"
        >
          <Phone className="w-4 h-4 text-[#4B5563]" strokeWidth={1.9} />
          <span>Call</span>
        </motion.a>

        <motion.a
          whileTap={{ scale: 0.94 }}
          href={CLINIC_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-4 min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#F5F5F7]/90 text-[#1D1D1F] hover:text-[#4B5563] transition-colors text-[10px] font-semibold tracking-tight"
          aria-label="Message Sage Hair and Skin Clinic on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 text-[#4B5563]" strokeWidth={1.9} />
          <span>WhatsApp</span>
        </motion.a>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={handleBookClick}
          className="col-span-5 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#1D1D1F] hover:bg-[#323236] shadow-[0_3px_10px_rgba(29,29,31,0.18)] transition-colors text-white text-xs font-semibold px-3 cursor-pointer"
        >
          <Calendar className="w-4 h-4 shrink-0" strokeWidth={1.9} />
          <span>{isContactPage ? 'Book Form' : 'Book Consult'}</span>
        </motion.button>
      </div>
    </motion.nav>
  );
}
