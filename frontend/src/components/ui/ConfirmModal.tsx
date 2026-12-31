import { Modal } from './Modal';
import { Trash2, Ban, Info } from 'lucide-react'; // Iconos dinámicos

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info'; // Agregamos 'warning'
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  variant = 'danger'
}: ConfirmModalProps) => {

  // Configuración dinámica según la variante
  const config = {
    danger: {
      icon: <Trash2 className="h-8 w-8" />,
      color: 'text-red-600',
      bg: 'bg-red-100',
      btn: 'bg-red-600 hover:bg-red-700'
    },
    warning: {
      icon: <Ban className="h-8 w-8" />,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      btn: 'bg-orange-600 hover:bg-orange-700'
    },
    info: {
      icon: <Info className="h-8 w-8" />,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      btn: 'bg-blue-600 hover:bg-blue-700'
    }
  };

  const currentStyle = config[variant];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Icono Dinámico */}
        <div className={`p-4 rounded-full ${currentStyle.bg} ${currentStyle.color}`}>
          {currentStyle.icon}
        </div>
        
        {/* Mensaje */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-1">{title}</h4>
          <p className="text-gray-500 text-sm leading-relaxed">
            {message}
          </p>
        </div>

        {/* Botones */}
        <div className="flex gap-3 w-full mt-4">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition focus:ring-2 focus:ring-gray-200"
          >
            {cancelText}
          </button>
          <button
            onClick={() => { onConfirm(); onClose(); }}
            className={`flex-1 px-4 py-2.5 text-white font-medium rounded-lg transition shadow-sm focus:ring-2 focus:ring-offset-1 ${currentStyle.btn}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};