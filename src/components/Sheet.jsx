import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Painel de papel que sobe da base; fecha com Esc ou clique fora.
const Sheet = ({ isOpen, onClose, title, children, footer }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-night/80"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 48, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-paper text-ink rounded-t-3xl md:rounded-3xl px-6 py-8 md:px-10 md:py-10"
            style={{ boxShadow: '0 -12px 40px -8px rgba(5, 8, 30, 0.7)' }}
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Fechar"
              className="absolute top-4 right-4 p-2 text-arch-2 hover:text-ink transition-colors"
            >
              <X size={22} />
            </button>
            <h2 className="font-display font-black text-3xl md:text-4xl leading-tight text-balance pr-8">{title}</h2>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-8">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Sheet;
