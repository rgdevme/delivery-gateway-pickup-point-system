import type { LayerProps } from 'react-map-gl/mapbox'

export const PICKUP_POINT_LAYER_ID = 'pickup-point-markers'
export const pointLayerStyle: LayerProps = {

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

const SEARCH_RESULT_LAYER_ID = 'search-result-marker'
export const searchResultLayerStyle: LayerProps = {
  id: SEARCH_RESULT_LAYER_ID,
  type: 'circle',
  paint: {
    'circle-color': '#ff6e13',
    'circle-radius': 8,
    'circle-stroke-color': '#ffffff',
    'circle-stroke-width': 1,
  },
}
