import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '../data/lightingData';

const QUICK_TOPICS = [
  'Bespoke Chandelier Quote',
  'Electrical Wiring & Smart Dimming',
  'Book Showroom Inspection',
  'Motorized Chandelier Hoist',
];

export const WhatsAppWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [customNote, setCustomNote] = useState('');

  const composedMessage = customNote.trim()
    ? `Hello Sky City Luxury Light (${selectedTopic}): ${customNote.trim()}`
    : `Hello Sky City Luxury Light, I would like to inquire about: ${selectedTopic}.`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[320px] sm:w-[350px] bg-[#161412] text-[#F8F6F1] border border-[#C9A76E]/35 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-4 bg-[#1E1B18] border-b border-[#F8F6F1]/10 flex items-center justify-between">
              <div>
                <div className="font-display text-lg font-medium text-[#F8F6F1]">
                  Sky City Concierge
                </div>
                <div className="text-xs text-[#C9A76E] tabular-nums">
                  WhatsApp · {WHATSAPP_DISPLAY}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Minimize WhatsApp concierge"
                className="w-8 h-8 inline-flex items-center justify-center text-[#F8F6F1]/70 hover:text-[#F8F6F1] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs leading-relaxed text-[#F8F6F1]/75">
                Speak directly with our lead lighting specialist for chandelier sizing, electrical schematics, or private showroom visits.
              </p>

              <div className="space-y-1.5">
                <div className="text-xs text-[#F8F6F1]/60">Select inquiry focus</div>
                <div className="grid grid-cols-1 gap-1.5">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`text-left px-3 py-2 text-xs border transition-colors duration-150 ${
                        selectedTopic === topic
                          ? 'border-[#C9A76E] bg-[#C9A76E]/15 text-[#F8F6F1]'
                          : 'border-[#F8F6F1]/12 bg-transparent text-[#F8F6F1]/75 hover:border-[#F8F6F1]/30'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="wa-custom-note" className="sr-only">
                  Optional project details
                </label>
                <textarea
                  id="wa-custom-note"
                  rows={2}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Optional: ceiling height, room type, or fixture code..."
                  className="w-full px-3 py-2 text-xs bg-[#121110] border border-[#F8F6F1]/15 text-[#F8F6F1] placeholder:text-[#F8F6F1]/40 focus:outline-none focus:border-[#C9A76E] resize-none"
                />
              </div>

              <a
                href={buildWhatsAppUrl(composedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#20BD5A] text-[#0E1810] text-xs font-semibold tracking-wide uppercase transition-colors duration-150"
              >
                <span>Open WhatsApp Chat</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Floating WhatsApp Trigger (explicitly exempt from stationary-button rule) */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        aria-label={`Chat on WhatsApp ${WHATSAPP_DISPLAY}`}
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#161412] text-[#F8F6F1] border border-[#C9A76E]/60 shadow-xl hover:border-[#25D366] transition-colors duration-150"
      >
        <span className="w-7 h-7 bg-[#25D366] text-[#0E1810] inline-flex items-center justify-center shrink-0">
          <MessageCircle className="w-4 h-4" />
        </span>
        <span className="text-xs font-medium tracking-wide whitespace-nowrap">
          WhatsApp · {WHATSAPP_DISPLAY}
        </span>
      </motion.button>
    </div>
  );
};
