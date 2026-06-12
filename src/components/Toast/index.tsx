import './styles.css'

interface ToastItem {
  id: number
  message: string
}

interface ToastProps {
  errors: ToastItem[]
  onClose: ( id: number ) => void
}

export const Toast = ( { errors, onClose }: ToastProps ) => {
  if ( errors.length === 0 ) return null

  return (
    <div className="toast-list" role="status">
      {errors.map( ( error ) => (
        <div className="toast" key={error.id} role="alert">
          <span>{error.message}</span>
          <button
            aria-label="Close message"
            onClick={() => onClose( error.id )}
            type="button"
          >
            x
          </button>
        </div>
      ) )}
    </div>
  )
}
