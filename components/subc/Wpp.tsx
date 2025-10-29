'use client';

import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

export default function SocialButtons() {
  const handleWhatsAppClick = () => {
    // Use só números: país (55) + DDD + número
    const phoneNumber = '5519998946958'; // 55 19 99894-6958 -> 5519998946958
    const message = 'Olá! Gostaria de saber mais informações.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleInstagramClick = () => {
    const instagramUsername = 'explorarviagens';
    const instagramUrl = `https://www.instagram.com/${instagramUsername}`;
    window.open(instagramUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-2 right-2 lg:bottom-6 lg:right-6 flex flex-col gap-4 z-50">
      {/* Botão WhatsApp */}
      <button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
        aria-label="Contato WhatsApp"
      >
        <FaWhatsapp className="text-xl lg:text-4xl" />
      </button>

      {/* Botão Instagram */}
      <button
        onClick={handleInstagramClick}
        className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
        aria-label="Instagram"
      >
        <FaInstagram className="text-xl lg:text-4xl" />
      </button>
    </div>
  );
}
