import { useQuery } from '@apollo/client/react'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useEffect, useMemo, useRef, useState } from 'react'
import MabBox, {
  Layer,
  Source,
  type LayerProps,
  type MapMouseEvent,
  type MapRef,
} from 'react-map-gl/mapbox'
import {
  GET_PICKUP_POINT_MARKERS
} from '../../graphql/queries'
import { useBroswerDimensions } from '../../hooks/useBrowserDimensions'
import { useGps } from '../../hooks/useGPS'
import { useMapSearchStore } from '../../store/mapSearch'
import type {
  GetPickupPointMarkersQuery,
  GetPickupPointMarkersVariables
} from '../../types'
import { toPointFeatureCollection, toSearchResultFeatureCollection } from '../../utils'
import { Loader } from '../Loader'
import { PickupPointInfoPanel } from '../PickupPointInfoPanel'
import { SearchBar } from '../SearchInput'
import { Toast } from '../Toast'

const PICKUP_POINT_LAYER_ID = 'pickup-point-markers'
const SEARCH_RESULT_LAYER_ID = 'search-result-marker'

export const Map = () => {
  const mapRef = useRef<MapRef | null>( null )
  const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN
  const sessionId = import.meta.env.VITE_DGW_SESSION_ID
  const size = useBroswerDimensions()
  const { location, requestLocation } = useGps()
  const searchedLocation = useMapSearchStore( ( state ) => state.location )
  const isLoading = useMapSearchStore( ( state ) => state.isLoading )
  const setLoading = useMapSearchStore( ( state ) => state.setIsLoading )
  const [activePickupPointId, setActivePickupPointId] = useState<string | null>( null )
  const [selectedPickupPointId, setSelectedPickupPointId] = useState<string | null>( null )
  const [toastMessage, setToastMessage] = useState<string | null>( null )

  const coordinates = useMemo( () => {
    if ( location.status != 'success' ) return null
    return { latitude: location.lat, longitude: location.lng }
  }, [location.status] )

  const { data, error, loading } = useQuery<
    GetPickupPointMarkersQuery,
    GetPickupPointMarkersVariables
  >( GET_PICKUP_POINT_MARKERS, {
    skip: !sessionId,
    variables: {
      first: 1000,
      page: 1,
      sessionId: sessionId ?? '',
    }
  } )

  const points = data?.session?.pickupPoint.pickupPoints.points.data ?? []
  const pointData = useMemo( () => toPointFeatureCollection( points ), [points] )
  const searchResultPointData = useMemo(
    () => toSearchResultFeatureCollection( searchedLocation ),
    [searchedLocation]
  )
  const activePickupPoint = useMemo( () => {
    return points.find( ( point ) => point.id === activePickupPointId ) ?? null
  }, [activePickupPointId, points] )

  const handleMapClick = ( event: MapMouseEvent ) => {
    const pickupPointId = event.features?.[0]?.properties?.id
    if ( typeof pickupPointId !== 'string' ) return
    setActivePickupPointId( pickupPointId )
  }

  useEffect( () => {
    requestLocation()
  }, [] )

  useEffect( () => {
    if ( location.status === 'error' ) {
      setToastMessage( location.message )
    }
  }, [location] )

  useEffect( () => {
    if ( !searchedLocation ) return

    mapRef.current?.flyTo( {
      center: [searchedLocation.longitude, searchedLocation.latitude],
      zoom: 12,
    } )
  }, [searchedLocation] )

  useEffect( () => {
    setLoading( loading )
  }, [loading] )

  useEffect( () => {
    if ( !mapboxToken ) {
      setToastMessage( 'VITE_MAPBOX_TOKEN is not set.' )
      return
    }

    if ( !sessionId ) {
      setToastMessage( 'VITE_DGW_SESSION_ID is not set.' )
    }
  }, [mapboxToken, sessionId] )

  useEffect( () => {
    if ( error ) {
      setToastMessage( error.message )
    }
  }, [error] )

  return <>
    {isLoading && <Loader />}
    <SearchBar />

    {mapboxToken && coordinates && (
      <MabBox
        ref={mapRef}
        mapboxAccessToken={mapboxToken}
        initialViewState={{
          ...coordinates,
          zoom: 6
        }}
        interactiveLayerIds={[PICKUP_POINT_LAYER_ID]}
        onClick={handleMapClick}
        onError={() => setToastMessage( 'Map failed to render.' )}
        style={size}
        mapStyle="mapbox://styles/mapbox/streets-v9"
      >
        <Source id='pickup-points' type="geojson" data={pointData} >
          <Layer {...pointLayerStyle} />
        </Source>
        <Source id='search-result' type="geojson" data={searchResultPointData}>
          <Layer {...searchResultLayerStyle} />
        </Source>
      </MabBox>
    )}

    {activePickupPoint && (
      <PickupPointInfoPanel
        activePickupPointId={activePickupPoint.id}
        isSelected={selectedPickupPointId === activePickupPoint.id}
        onClose={() => setActivePickupPointId( null )}
        onSelect={setSelectedPickupPointId}
        point={activePickupPoint}
      />
    )}
    {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage( null )} />}
  </>
}

const pointLayerStyle: LayerProps = {
  id: PICKUP_POINT_LAYER_ID,
  type: 'circle',
  paint: {
    'circle-color': [
      'match',
      ['get', 'type'],
      'LOCKER',
      '#2563eb',
      'POST_OFFICE',
      '#16a34a',
      'SHOP',
      '#f97316',
      '#64748b',
    ],
    'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, 3, 10, 6, 15, 10],
    'circle-opacity': 0.85,
    'circle-stroke-color': '#ffffff',
    'circle-stroke-width': 1,
  },
}

const searchResultLayerStyle: LayerProps = {
  id: SEARCH_RESULT_LAYER_ID,
  type: 'circle',
  paint: {
    'circle-color': '#ff6e13',
    'circle-radius': 8,
    'circle-stroke-color': '#ffffff',
    'circle-stroke-width': 1,
  },
}
