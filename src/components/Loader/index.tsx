import { IconLoader2 } from '@tabler/icons-react'
import './styles.css'
import { useMapSearchStore } from '../../store/mapSearch'

export const Loader = () => {
  const isLoading = useMapSearchStore( ( state ) => state.isLoading )

  return !isLoading ? null : <div id='loader-overlay'>
    <IconLoader2 className='loader-icon' stroke={2} size={48} color='#ffffff' />
  </div>
}