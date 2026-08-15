import React, { useState, useRef, useEffect } from 'react';
import { FaComments, FaTimes } from 'react-icons/fa';
import { GeminiChat } from '../GeminiChat';
import './ChatToggle.css';

const ChatToggle: React.FC = () => {
  const [open, setOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Clique fora para fechar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        chatRef.current &&
        !chatRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [open]);

  const toggleChat = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      <div
        className={`chat-box ${open ? 'visible' : 'hidden'}`}
        ref={chatRef}
      >
        <GeminiChat />
      </div>

      <button
        ref={buttonRef}
        onClick={toggleChat}
        className={`floating-button ${open ? 'chat-open' : ''}`}
        aria-label="Abrir/Fechar Chat"
      >
        <span className="icon-chat">
          <FaComments size={24} color="#fff" />
        </span>
        <span className="icon-close">
          <FaTimes size={24} color="#fff" />
        </span>
      </button>
    </>
  );
};

export default ChatToggle;
