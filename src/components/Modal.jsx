import './Modal.css'

/**
 * Blurred full-screen backdrop with a dialog laid out on the scaled stage.
 * Pass it as `overlay` to <Stage>. Tapping outside the dialog calls
 * `onClose`; leave it out for a modal that only its own buttons close.
 * `labelId` is the id of the element holding the dialog title.
 */
export default function Modal({ labelId, onClose, className = '', children }) {
  const handleBackdropPress = (event) => {
    if (event.target === event.currentTarget) onClose?.()
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropPress}>
      <div className="stage" onClick={handleBackdropPress}>
        <div role="dialog" aria-modal="true" aria-labelledby={labelId} className={`modal ${className}`}>
          {children}
        </div>
      </div>
    </div>
  )
}
