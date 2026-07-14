export default function Modal({ children, onClose, closeable = true }) {
  return (
    <div
      className="modal-overlay"
      onClick={(e) => closeable && e.target === e.currentTarget && onClose()}
    >
      <div className="modal">{children}</div>
    </div>
  );
}
