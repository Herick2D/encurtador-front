'use client';

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-800 bg-[#0A0A0A]">
      <div className="container mx-auto flex items-center justify-center px-4 py-4 sm:py-6">
        <div className="text-center text-xs sm:text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} EncurtaAí. Todos os direitos reservados.</p>
          <p>Desenvolvido em Magé, RJ.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;