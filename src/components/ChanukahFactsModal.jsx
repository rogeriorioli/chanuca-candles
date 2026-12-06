import React from 'react';
import Sheet from './Sheet';
import Flame from './Flame';

const ChanukahFactsModal = ({ isOpen, onClose, title, content, isLoading }) => (
  <Sheet
    isOpen={isOpen}
    onClose={onClose}
    title={isLoading ? 'Curiosidades' : title}
    footer={
      <button
        onClick={onClose}
        className="px-6 py-2.5 bg-ink text-paper font-semibold rounded-md hover:bg-arch-2 transition-colors"
      >
        Fechar
      </button>
    }
  >
    {isLoading ? (
      <div className="py-10 flex flex-col items-center gap-3" role="status">
        <Flame className="w-6" />
        <p className="text-ink/80">Perguntando ao Gemini...</p>
      </div>
    ) : (
      <div className="text-lg leading-relaxed whitespace-pre-line max-w-prose">{content}</div>
    )}
  </Sheet>
);

export default ChanukahFactsModal;
