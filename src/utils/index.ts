import type { Feature, FeatureCollection, Point } from 'geojson'
import type { PickupPointMarker } from '../types'

export const toPointFeatureCollection = (
  points: PickupPointMarker[]
): FeatureCollection<Point> => {
  return {
    type: 'FeatureCollection',
    features: points.map<Feature<Point>>( ( point ) => ( {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [point.location.longitude, point.location.latitude],
      },
      properties: {
        id: point.id,
        name: point.name,
        type: point.type,
      },
    } ) ),
  }
}
