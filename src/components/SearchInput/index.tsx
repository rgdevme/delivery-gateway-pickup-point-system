import type { FormEvent } from 'react'
import { useMapSearchStore } from '../../store/mapSearch'
import { Toast } from '../Toast'
import './styles.css'

export const SearchBar = () => {
  const error = useMapSearchStore( ( state ) => state.error )
  const isLoading = useMapSearchStore( ( state ) => state.isLoading )
  const query = useMapSearchStore( ( state ) => state.query )
  const setError = useMapSearchStore( ( state ) => state.setError )
  const setIsLoading = useMapSearchStore( ( state ) => state.setIsLoading )
  const setLocation = useMapSearchStore( ( state ) => state.setLocation )
  const setQuery = useMapSearchStore( ( state ) => state.setQuery )

  const handleSubmit = async ( event: FormEvent<HTMLFormElement> ) => {
    event.preventDefault()
    const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN

    if ( !query.trim() ) return

    setError( null )
    setIsLoading( true )

    try {
      if ( !mapboxToken ) throw new Error( 'VITE_MAPBOX_TOKEN is not set.' )

      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent( query.trim() )}.json?access_token=${mapboxToken}&limit=1`
      )

      if ( !response.ok ) throw new Error( 'Search failed.' )

      const data = await response.json()
      const feature = data.features?.[0]

      if ( !feature ) throw new Error( 'No location found.' )

      setLocation( {
        latitude: feature.center[1],
        longitude: feature.center[0],
        label: feature.place_name,
      } )
    } catch ( error ) {
      setError( error instanceof Error ? error.message : 'Search failed.' )
    } finally {
      setIsLoading( false )
    }
  }

  return <form id='searchbar' onSubmit={handleSubmit}>
    <input
      aria-label='Search address or city'
      onChange={( event ) => setQuery( event.target.value )}
      placeholder='Search address or city'
      type='search'
      value={query}
    />
    <button disabled={isLoading} type='submit'>
      {isLoading ? 'Searching...' : 'Search'}
    </button>
    {error && <Toast message={error} onClose={() => setError( null )} />}
  </form>
}
