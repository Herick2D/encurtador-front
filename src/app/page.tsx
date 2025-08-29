'use client';

import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import InfoCard from '../components/InfoCard';
import { FiMail, FiLinkedin } from 'react-icons/fi';

export default function Home() {
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>('');
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleShortenUrl = async () => {
    if (!originalUrl) {
      toast.error('Por favor, insira uma URL para encurtar.');
      return;
    }
    setLoading(true);
    setShortUrl(null);
    try {
      const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/shorten`;
      const response = await axios.post(apiUrl, {
        originalUrl: originalUrl,
      });

      setShortUrl(response.data.shortUrl);
      toast.success('Link encurtado com sucesso!');
      setOriginalUrl('');
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.error || 'Ocorreu um erro ao encurtar o link.');
      } else {
        console.error('Erro de Axios:', error);
        toast.error('Não foi possível conectar ao servidor. Verifique sua conexão.');
      }
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (shortUrl) {
      navigator.clipboard.writeText(shortUrl);
      toast.info('Link encurtado copiado para a área de transferência!');
    }
  };

  const handleCardToggle = (cardName: string) => {
    setActiveCard(current => (current === cardName ? null : cardName));
  };

  const handleCloseCard = () => {
    setActiveCard(null);
  };

  const copyEmailToClipboard = () => {
    const email = process.env.NEXT_PUBLIC_PROFESSIONAL_EMAIL;
    if (email) {
      navigator.clipboard.writeText(email);
      toast.info('E-mail copiado para a área de transferência!');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-200 flex flex-col font-sans">
      <ToastContainer position="top-center" autoClose={3000} theme="dark" />
      
      <Navbar onLinkClick={handleCardToggle} />

      <HeroSection
        originalUrl={originalUrl}
        setOriginalUrl={setOriginalUrl}
        shortUrl={shortUrl}
        loading={loading}
        handleShortenUrl={handleShortenUrl}
        copyToClipboard={copyToClipboard}
      />

      <Footer />

      {activeCard === 'contact' && (
        <InfoCard title="Contato" onClose={handleCloseCard}>
          <div className="flex flex-col space-y-4">
            <button
              onClick={copyEmailToClipboard}
              className="flex items-center p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors w-full"
            >
              <FiMail className="mr-3 text-blue-400" size={20} />
              <span>{process.env.NEXT_PUBLIC_PROFESSIONAL_EMAIL}</span>
            </button>
            <a
              href={process.env.NEXT_PUBLIC_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors w-full"
            >
              <FiLinkedin className="mr-3 text-blue-400" size={20} />
              <span>Herick Moreira</span>
            </a>
          </div>
        </InfoCard>
      )}

      {activeCard === 'coffee' && (
        <InfoCard title="Me pague um café ☕" onClose={handleCloseCard}>
          <div className="text-center">
            <p className="mb-4">
              Se esta ferramenta foi útil para você, considere me apoiar com um café!
              Sua contribuição ajuda a manter projetos como este no ar.
            </p>
            <div className="bg-white p-4 rounded-lg inline-block">
              <img src={process.env.NEXT_PUBLIC_PIX_QR_CODE_URL} alt="QR Code PIX" width="150" height="150" />
            </div>
            <p className="mt-2 text-sm text-gray-400">Escaneie o QR Code com o app do seu banco.</p>
          </div>
        </InfoCard>
      )}
    </div>
  );
}