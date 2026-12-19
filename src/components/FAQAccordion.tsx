import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQItem } from '../data/clinicData';
import { EDITORIAL_EASE, SECTION_VIEWPORT } from './SectionReveal';

interface FAQAccordionProps {
  items: FAQItem[];
  accentColor?: string;
  textColor?: string;
  borderColor?: string;
}

export default function FAQAccordion({
  items,
  accentColor = '#4B5563',
  textColor = '#1F2937',
  borderColor = 'rgba(0,0,0,0.08)',
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <motion.div
            key={item.question}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{
              duration: 0.45,
              delay: index * 0.05,
              ease: EDITORIAL_EASE,
            }}
            style={{ borderColor }}
            className="border rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.025)] transition-colors duration-150 overflow-hidden"
          >
            <h3 className="m-0 text-base sm:text-lg font-medium font-sans" style={{ color: textColor }}>
              <motion.button
                id={buttonId}
                type="button"
                whileTap={{ scale: 0.99 }}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4.5 sm:px-6 sm:py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4B5563]"
              >
                <span className="leading-snug">{item.question}</span>
                <span
                  aria-hidden="true"
                  style={{ color: accentColor }}
                  className={`shrink-0 transition-transform duration-200 ease-out ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  <Plus className="w-5 h-5" strokeWidth={1.75} />
                </span>
              </motion.button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-[15px] leading-relaxed text-[#6E6E73]"
                >
                  {item.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
