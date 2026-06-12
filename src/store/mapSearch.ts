import { create } from 'zustand'

interface MapSearchLocation {
  latitude: number
  longitude: number
  label: string
}

interface MapSearchState {
  error: string | null
  isLoading: boolean
  location: MapSearchLocation | null
  query: string
  setError: ( error: string | null ) => void
  setIsLoading: ( isLoading: boolean ) => void
  setLocation: ( location: MapSearchLocation | null ) => void
  setQuery: ( query: string ) => void
}

export const useMapSearchStore = create<MapSearchState>( ( set ) => ( {
  error: null,
  isLoading: false,
  location: null,
  query: '',
  setError: ( error ) => set( { error } ),
  setIsLoading: ( isLoading ) => set( { isLoading } ),
  setLocation: ( location ) => set( { location } ),
  setQuery: ( query ) => set( { query } ),
} ) )
