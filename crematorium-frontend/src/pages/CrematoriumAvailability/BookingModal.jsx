
const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = "md", 
  closeOnOverlayClick = true 
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: "w-80",
    md: "w-96",
    lg: "w-100",  
    xl: "w-100"   
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={closeOnOverlayClick ? onClose : null}
      ></div>

      {/* Modal content */}
      <div className={`bg-white rounded-lg shadow-lg z-10 ${sizeClasses[size]} max-w-full max-h-[90vh] overflow-y-auto`}>
        {/* Header */}
        {/* <div className="flex justify-between items-center p-6 pb-4 border-b">
          <h2 className="text-lg font-bold text-gray-800">{title}</h2>
          <button
            className="text-gray-800 hover:text-gray-700 transition-colors"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div> */}

        {/* Body */}
        <div className="p-0">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;