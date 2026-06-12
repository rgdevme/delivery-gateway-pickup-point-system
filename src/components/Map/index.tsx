import 'mapbox-gl/dist/mapbox-gl.css'
import { useEffect, useMemo } from 'react'
import MabBox from 'react-map-gl/mapbox'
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

  useEffect( () => {
    requestLocation()
  }, [] )

  return <>
    {!coordinates && <Loader />}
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
