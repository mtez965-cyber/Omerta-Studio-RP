import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  src,
  alt,
  title,
  caption,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative flex w-full max-w-6xl flex-col gap-4 rounded-xl border border-[#262633] bg-[#0e0e14] p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 text-sm text-[#a1a1aa]">{caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l'aperçu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#262633] bg-[#181822] text-white transition-colors hover:border-[#8b5cf6] hover:text-[#c4b5fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#262633] bg-[#09090d]">
          <ResilientImage
            src={src}
            alt={alt}
            fallbackTitle={title}
            fallbackSubtitle={caption}
            className="max-h-[74vh] w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};
