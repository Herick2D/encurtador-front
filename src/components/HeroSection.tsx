'use client';

import { FiLink, FiCopy } from 'react-icons/fi';

interface HeroSectionProps {
  originalUrl: string;
  setOriginalUrl: (url: string) => void;
  shortUrl: string | null;
  loading: boolean;
  handleShortenUrl: () => void;
  copyToClipboard: () => void;
}

const HeroSection = ({
  originalUrl,
  setOriginalUrl,
  shortUrl,
  loading,
  handleShortenUrl,
  copyToClipboard,
}: HeroSectionProps) => {
  return (
    <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
      <div className="bg-gray-900/50 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-10 max-w-2xl w-full text-center border border-gray-700">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-100">
          Encurtador de URLs
        </h1>
        <p className="text-md sm:text-lg mb-8 text-gray-400">
          Cole uma URL longa para criar uma versão curta, segura e fácil de compartilhar.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="url"
            aria-label="URL a ser encurtada"
            className="flex-grow p-4 rounded-lg border border-gray-600 bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 text-base"
            placeholder="https://exemplo.com/..."
            value={originalUrl}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOriginalUrl(e.target.value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
              if (e.key === 'Enter') {
                handleShortenUrl();
              }
            }}
          />
          <button
            onClick={handleShortenUrl}
            aria-label="Encurtar URL"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-base flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <span role="status" className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processando
              </span>
            ) : (
              <>
                <FiLink /> Encurtar URL
              </>
            )}
          </button>
        </div>

        {shortUrl && (
          <div className="mt-8 p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-inner flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in-up">
            <p className="text-base break-all text-gray-300">
              <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors duration-300 font-mono">{shortUrl}</a>
            </p>
            <button
              onClick={copyToClipboard}
              aria-label="Copiar URL para área de transferência"
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-md shadow-sm transition-colors duration-300 flex items-center gap-2 text-sm w-full sm:w-auto"
            >
              <FiCopy /> Copiar
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default HeroSection;