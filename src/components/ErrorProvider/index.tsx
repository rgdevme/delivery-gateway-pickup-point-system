import {
  Component,
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'
import { Toast } from '../Toast'

interface QueuedError {
  id: number
  message: string
}

const ErrorContext = createContext<( ( error: unknown ) => void ) | null>( null )
const TOAST_TIMEOUT = 4000

class ErrorBoundary extends Component<{
  children: ReactNode
  onError: ( error: unknown ) => void
}, {
  hasError: boolean
}> {
  state = {
    hasError: false,
  }

  static getDerivedStateFromError = () => {
    return { hasError: true }
  }

  componentDidCatch = ( error: Error ) => {
    this.props.onError( error )
  }

  render = () => {
    if ( this.state.hasError ) return null

    return this.props.children
  }
}

export const ErrorProvider = ( { children }: { children: ReactNode } ) => {
  const [errors, setErrors] = useState<QueuedError[]>( [] )

  const removeError = useCallback( ( id: number ) => {
    setErrors( ( currentErrors ) => currentErrors.filter( ( error ) => error.id !== id ) )
  }, [] )

  const pushError = useCallback( ( error: unknown ) => {
    const id = Date.now() + Math.random()
    const message = getErrorMessage( error )

    setErrors( ( currentErrors ) => [...currentErrors, { id, message }] )

    window.setTimeout( () => {
      removeError( id )
    }, TOAST_TIMEOUT )
  }, [removeError] )

  return (
    <ErrorContext.Provider value={pushError}>
      <ErrorBoundary onError={pushError}>
        {children}
      </ErrorBoundary>
      <Toast errors={errors} onClose={removeError} />
    </ErrorContext.Provider>
  )
}

export const useErrorQueue = () => {
  const context = useContext( ErrorContext )

  if ( !context ) {
    throw new Error( 'useErrorQueue must be used inside ErrorProvider.' )
  }

  return { pushError: context }
}

const getErrorMessage = ( error: unknown ) => {
  if ( error instanceof Error ) return error.message
  if ( typeof error === 'string' ) return error

  return 'Something went wrong.'
}
