import { useEffect, useState } from 'react'

interface Dimensions {
  width: number | undefined
  height: number | undefined
}

export const useBroswerDimensions = () => {
  const [windowSize, setWindowSize] = useState<Dimensions>( {
    width: undefined,
    height: undefined,
  } )

  useEffect( () => {
    function handleResize () {
      setWindowSize( {
        width: window.innerWidth,
        height: window.innerHeight,
      } )
    }

    // Add event listener
    window.addEventListener( 'resize', handleResize )

    // Call handler right away so state gets updated with initial size
    handleResize()

    // Remove event listener on cleanup
    return () => window.removeEventListener( 'resize', handleResize )
  }, [] )

  return windowSize
}
