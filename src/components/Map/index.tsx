import { useQuery } from '@apollo/client/react'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useEffect, useMemo } from 'react'
import MabBox from 'react-map-gl/mapbox'
import { GET_PICKUP_POINT_MARKERS } from '../../graphql/queries'
import { useBroswerDimensions } from '../../hooks/useBrowserDimensions'
import { useGps } from '../../hooks/useGPS'
import { Loader } from '../Loader'

export const Map = () => {
  const size = useBroswerDimensions()
  const { location, requestLocation } = useGps()

  const coordinates = useMemo( () => {
    if ( location.status != 'success' ) return null
    return { latitude: location.lat, longitude: location.lng }
  }, [location.status] )

  const { data, loading } = useQuery( GET_PICKUP_POINT_MARKERS, {
    variables: {
      first: 0,
      sessionId: import.meta.env.VITE_DGW_SESSION_ID,
    }
  } )

  useEffect( () => {
    requestLocation()
  }, [] )

  return <>
    {loading || !coordinates && <Loader />}
    <MabBox
      mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
      initialViewState={{
        ...coordinates,
        zoom: 6
      }}
      style={size}
      mapStyle="mapbox://styles/mapbox/streets-v9"
    >
    </MabBox>
  </>
}
