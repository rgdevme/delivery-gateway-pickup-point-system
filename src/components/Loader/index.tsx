import { IconLoader2 } from '@tabler/icons-react'
import './styles.css'

export const Loader = () => {
  return <div id='loader-overlay'>
    <IconLoader2 className='loader-icon' stroke={2} size={48} color='#ffffff' />
  </div>
}