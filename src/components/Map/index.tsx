import { useQuery } from '@apollo/client/react'
import 'mapbox-gl/dist/mapbox-gl.css'
import { useEffect, useMemo, useState } from 'react'
import MabBox, {
  Layer,
  Source,
  type LayerProps,
  type MapMouseEvent,
} from 'react-map-gl/mapbox'
import {
  GET_PICKUP_POINT_DETAILS,
  GET_PICKUP_POINT_MARKERS,
} from '../../graphql/queries'
import { useBroswerDimensions } from '../../hooks/useBrowserDimensions'
import { useGps } from '../../hooks/useGPS'
import type {
  GetPickupPointDetailsQuery,
  GetPickupPointDetailsVariables,
  GetPickupPointMarkersQuery,
  GetPickupPointMarkersVariables
} from '../../types'
import { toPointFeatureCollection } from '../../utils'
import { Loader } from '../Loader'
import { PickupPointInfoPanel } from '../PickupPointInfoPanel'
import { SearchBar } from '../SearchInput'

const PICKUP_POINT_LAYER_ID = 'pickup-point-markers'

export const Map = () => {
  const size = useBroswerDimensions()
  const { location, requestLocation } = useGps()
  const [activePickupPointId, setActivePickupPointId] = useState<string | null>( null )
  const [selectedPickupPointId, setSelectedPickupPointId] = useState<string | null>( null )

  const coordinates = useMemo( () => {
    if ( location.status != 'success' ) return null
    return { latitude: location.lat, longitude: location.lng }
  }, [location.status] )

  const { data, loading } = useQuery<
    GetPickupPointMarkersQuery,
    GetPickupPointMarkersVariables
  >( GET_PICKUP_POINT_MARKERS, {
    variables: {
      first: 1000,
      page: 1,
      sessionId: import.meta.env.VITE_DGW_SESSION_ID,
    }
  } )

  const points = data?.session?.pickupPoint.pickupPoints.points.data ?? []
  const pointData = useMemo( () => toPointFeatureCollection( points ), [points] )
  const activePickupPoint = useMemo( () => {
    return points.find( ( point ) => point.id === activePickupPointId ) ?? null
  }, [activePickupPointId, points] )

  const { data: detailsData, loading: detailsLoading } = useQuery<
    GetPickupPointDetailsQuery,
    GetPickupPointDetailsVariables
  >( GET_PICKUP_POINT_DETAILS, {
    skip: !activePickupPointId,
    variables: {
      id: activePickupPointId ?? '',
      sessionId: import.meta.env.VITE_DGW_SESSION_ID,
    }
  } )

  const pickupPointDetails = detailsData?.session?.pickupPoint.pickupPoint ?? null

  const handleMapClick = ( event: MapMouseEvent ) => {
    const pickupPointId = event.features?.[0]?.properties?.id

    if ( typeof pickupPointId !== 'string' ) return

    setActivePickupPointId( pickupPointId )
  }

  useEffect( () => {
    requestLocation()
  }, [] )

  return <>
    {loading || !coordinates && <Loader />}
    <SearchBar />
    <MabBox
      mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
      initialViewState={{
        ...coordinates,
        zoom: 6
      }}
      interactiveLayerIds={[PICKUP_POINT_LAYER_ID]}
      onClick={handleMapClick}
      style={size}
      mapStyle="mapbox://styles/mapbox/streets-v9"
    >
      <Source id='pickup-points' type="geojson" data={pointData} >
        <Layer {...pointLayerStyle} />
      </Source>
    </MabBox>
    {activePickupPoint && (
      <PickupPointInfoPanel
        details={pickupPointDetails}
        isSelected={selectedPickupPointId === activePickupPoint.id}
        loading={detailsLoading}
        onClose={() => setActivePickupPointId( null )}
        onSelect={setSelectedPickupPointId}
        point={activePickupPoint}
      />
    )}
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
