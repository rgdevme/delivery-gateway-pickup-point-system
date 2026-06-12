import './styles.css'

interface ToastProps {
  message: string
  onClose?: () => void
}

export const Toast = ( { message, onClose }: ToastProps ) => {
  return (
    <div className="toast" role="alert">
      <span>{message}</span>
      {onClose && (
        <button aria-label="Close message" onClick={onClose} type="button">
          x
        </button>
      )}
    </div>
  )
}
