import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { ChandelierPiece, buildWhatsAppUrl, WHATSAPP_DISPLAY } from '../data/lightingData';
import { LuminaireIllustration } from './LuminaireIllustration';

interface SpecModalProps {
  piece: ChandelierPiece | null;
  onClose: () => void;
}

export const SpecModal: React.FC<SpecModalProps> = ({ piece, onClose }) => {
  useEffect(() => {
    if (!piece) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [piece, onClose]);

  if (!piece) return null;

  const waMessage = `Hello Sky City Luxury Light, I would like to request pricing and installation details for the ${piece.name} (${piece.code}).`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#121110]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8F6F1] text-[#1C1A17] border border-[#1C1A17]/15 overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Visual Column */}
          <div className="md:col-span-5 bg-[#181613] min-h-[260px] md:min-h-full relative">
            {piece.image ? (
              <img
                src={piece.image}
                alt={piece.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <LuminaireIllustration
                variant={piece.illustrationVariant || 'ring'}
                title={piece.name}
              />
            )}
          </div>

          {/* Specification Column */}
          <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-[#1C1A17]/10 pb-4">
                <div>
                  <div className="text-xs text-[#6E675F] tracking-wide flex items-center gap-2">
                    <span className="tabular-nums">{piece.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{piece.category}</span>
                  </div>
                  <h3
                    id="spec-modal-title"
                    className="font-display text-2xl md:text-3xl font-medium text-[#1C1A17] mt-1"
                  >
                    {piece.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close specifications"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#1C1A17]/15 text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#F8F6F1] transition-colors duration-150 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-[#4A443E] mt-4">
                {piece.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-xs border-t border-[#1C1A17]/10 pt-5">
                <div>
                  <dt className="text-[#6E675F]">Dimensions</dt>
                  <dd className="text-[#1C1A17] font-medium mt-0.5 tabular-nums">{piece.dimensions}</dd>
                </div>
                <div>
                  <dt className="text-[#6E675F]">Electrical Load</dt>
                  <dd className="text-[#1C1A17] font-medium mt-0.5 tabular-nums">{piece.wattage}</dd>
                </div>
                <div>
                  <dt className="text-[#6E675F]">Color Temperature</dt>
                  <dd className="text-[#1C1A17] font-medium mt-0.5 tabular-nums">{piece.kelvin}</dd>
                </div>
                <div>
                  <dt className="text-[#6E675F]">Optical Index</dt>
                  <dd className="text-[#1C1A17] font-medium mt-0.5 tabular-nums">{piece.cri}</dd>
                </div>
                <div>
                  <dt className="text-[#6E675F]">Primary Finish</dt>
                  <dd className="text-[#1C1A17] font-medium mt-0.5">{piece.finish}</dd>
                </div>
                <div>
                  <dt className="text-[#6E675F]">Dimming Protocol</dt>
                  <dd className="text-[#1C1A17] font-medium mt-0.5">{piece.dimming}</dd>
                </div>
              </dl>

              <div className="mt-5 p-4 bg-[#EFECE6] border border-[#1C1A17]/10">
                <div className="text-xs font-medium text-[#1C1A17]">Electrical Engineering Note</div>
                <p className="text-xs leading-relaxed text-[#4A443E] mt-1">{piece.electricalNote}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#1C1A17]/10 pt-5">
              <div>
                <div className="text-xs text-[#6E675F]">Guide Investment</div>
                <div className="text-lg font-medium text-[#1C1A17] tabular-nums">{piece.priceGuide}</div>
              </div>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1C1A17] text-[#F8F6F1] hover:bg-[#B08D57] hover:text-[#121110] text-xs font-medium tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Request via WhatsApp ({WHATSAPP_DISPLAY})</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
