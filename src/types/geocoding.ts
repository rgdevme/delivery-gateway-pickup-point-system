export interface GeocodedLocation {
  label: string
  location: {
    latitude: number
    longitude: number
  }
  boundingBox?: {
    southWest: {
      latitude: number
      longitude: number
    }
    northEast: {
      latitude: number
      longitude: number
    }
  }
}

export interface MapboxGeocodingFeature {
  id: string
  place_name: string
  center: [number, number]
  bbox?: [number, number, number, number]
}

export interface MapboxGeocodingResponse {
  features: MapboxGeocodingFeature[]
}
