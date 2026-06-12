import { useState } from "react"

type LocationState =
  | { status: "idle" | "loading" }
  | { status: "success"; lat: number; lng: number; accuracy: number }
  | { status: "error"; message: string }

export const useGps = () => {
  const [location, setLocation] = useState<LocationState>( { status: "idle" } )

  const requestLocation = () => {
    if ( !navigator.geolocation ) {
      setLocation( {
        status: "error",
        message: "Geolocation is not supported by this browser.",
      } )
      return
    }

    setLocation( { status: "loading" } )

    navigator.geolocation.getCurrentPosition(
      ( position ) => {
        setLocation( {
          status: "success",
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        } )
      },
      ( error ) => {
        setLocation( {
          status: "error",
          message: error.message,
        } )
      },
      {
        enableHighAccuracy: true,
        timeout: 10_000,
        maximumAge: 60_000,
      }
    )
  }

  return { location, requestLocation }
}