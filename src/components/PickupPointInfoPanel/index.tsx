import type {
  PickupPointAddress,
  PickupPointDay,
  PickupPointDetails,
  PickupPointMarker,
  PickupPointOpeningHour,
  PickupPointType,
} from '../../types'
import './styles.css'

interface PickupPointInfoPanelProps {
  details?: PickupPointDetails | null
  isSelected: boolean
  loading: boolean
  onClose: () => void
  onSelect: (id: string) => void
  point: PickupPointMarker
}

const DAY_LABELS: Record<PickupPointDay, string> = {
  MONDAY: 'Monday',
  TUESDAY: 'Tuesday',
  WEDNESDAY: 'Wednesday',
  THURSDAY: 'Thursday',
  FRIDAY: 'Friday',
  SATURDAY: 'Saturday',
  SUNDAY: 'Sunday',
}

export const PickupPointInfoPanel = ( {
  details,
  isSelected,
  loading,
  onClose,
  onSelect,
  point,
}: PickupPointInfoPanelProps ) => {
  const pointDetails = details ?? point

  return (
    <aside className="pickup-point-panel" aria-label="Pickup point details">
      <button
        aria-label="Close pickup point details"
        className="pickup-point-panel__close"
        onClick={( event ) => {
          event.stopPropagation()
          onClose()
        }}
        type="button"
      >
        x
      </button>

      <h2>{pointDetails.name}</h2>

      <dl>
        <dt>Address</dt>
        <dd>{formatAddress( pointDetails.address )}</dd>

        <dt>Type</dt>
        <dd>{formatPickupPointType( pointDetails.type )}</dd>

        <dt>Opening hours</dt>
        <dd>
          {loading ? 'Loading opening hours...' : formatOpeningHours( details )}
        </dd>
      </dl>

      <button
        className="pickup-point-panel__select"
        onClick={( event ) => {
          event.stopPropagation()
          onSelect( point.id )
        }}
        type="button"
      >
        {isSelected ? 'Selected' : 'Select'}
      </button>
    </aside>
  )
}

const formatAddress = ( address: PickupPointAddress ) => {
  return [
    `${address.postalCode} ${address.city}`,
    address.addressLine1,
    address.addressLine2,
  ].filter( Boolean ).join( ', ' )
}

const formatPickupPointType = ( type: PickupPointType | null ) => {
  if ( !type ) return 'Pickup point'

  return type
    .toLowerCase()
    .split( '_' )
    .map( ( part ) => `${part.slice( 0, 1 ).toUpperCase()}${part.slice( 1 )}` )
    .join( ' ' )
}

const formatOpeningHours = ( details?: PickupPointDetails | null ) => {
  if ( !details ) return 'Opening hours unavailable'
  if ( details.isOpenTwentyFourSeven ) return 'Open 24/7'
  if ( details.openingHours.length === 0 ) return 'No opening hours listed'

  return details.openingHours.map( formatOpeningHour ).join( ', ' )
}

const formatOpeningHour = ( openingHour: PickupPointOpeningHour ) => {
  return `${DAY_LABELS[openingHour.day]} ${formatTime( openingHour.start )}-${formatTime( openingHour.end )}`
}

const formatTime = ( time: { hour: number; minute: number } ) => {
  return `${String( time.hour ).padStart( 2, '0' )}:${String( time.minute ).padStart( 2, '0' )}`
}
