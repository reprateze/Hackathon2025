import React from 'react';

interface NotificationPopupProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: string[]; // Lista de notificações
}

const NotificationPopup: React.FC<NotificationPopupProps> = ({ isOpen, onClose, notifications }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-12 mt-2 mr-4 w-80 bg-[#101324] text-white rounded-lg shadow-lg z-50">
      <div className="p-4">
        <h3 className="font-semibold mb-2">📢 Notificações</h3>

        {notifications.length > 0 ? (
          <ul className="space-y-3 mb-4">
            {notifications.map((notification, index) => (
              <li key={index} className="text-sm flex items-start gap-2">
                <span>⚠️</span>
                <span>{notification}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm mb-4">Nenhuma notificação.</p>
        )}

        <button
          onClick={onClose}
          className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1 rounded w-full"
        >
          Fechar
        </button>
      </div>
    </div>
  );
};

export default NotificationPopup;
