export type PickupPointType = 'LOCKER' | 'POST_OFFICE' | 'SHOP'

export type PickupPointDay =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY'

export type PickupPointSortField = 'DISTANCE' | 'PRICE'

export type OrderDirection = 'ASC' | 'DESC'

export interface Location {
  latitude: number
  longitude: number
}

export interface LocationInput {
  latitude: number
  longitude: number
}

export interface PickupPointBoundingBoxFilterInput {
  southWest: LocationInput
  northEast: LocationInput
}

export interface PickupPointDistanceFilterInput {
  location: LocationInput
  distance: number
}

export interface PickupPointFilterInput {
  isCustom?: boolean
  boundingBox?: PickupPointBoundingBoxFilterInput
  distance?: PickupPointDistanceFilterInput
  search?: string
  country?: string
  postalCode?: string
  hasWheelchairAccess?: boolean
  type?: PickupPointType[]
  isOpenTwentyFourSeven?: boolean
}

export interface PickupPointSortInput {
  field: PickupPointSortField
  direction?: OrderDirection
  location?: LocationInput
}

export interface PickupPointAddress {
  country: string
  state: string | null
  city: string
  postalCode: string
  addressLine1: string
  addressLine2: string | null
}

export interface PickupPointBrand {
  name: string
  icon: string | null
}

export interface PickupPointMarker {
  id: string
  pid: number
  name: string
  type: PickupPointType | null
  isAvailable: boolean
  provider: PickupPointBrand | null
  operator: PickupPointBrand | null
  address: PickupPointAddress
  location: Location
}

export interface PickupPointTime {
  hour: number
  minute: number
}

export interface PickupPointOpeningHour {
  day: PickupPointDay
  start: PickupPointTime
  end: PickupPointTime
}

export interface PickupPointDetails extends PickupPointMarker {
  phone: string | null
  openingHours: PickupPointOpeningHour[]
  isOpenTwentyFourSeven: boolean
}

export interface PickupPointPaginatorInfo {
  count: number
  currentPage: number
  firstItem: number | null
  hasMorePages: boolean
  lastItem: number | null
  lastPage: number
  perPage: number
  total: number
}

export interface GetPickupPointMarkersQuery {
  session: {
    id: string
    pickupPoint: {
      enabled: boolean
      merchant: {
        id: string
        name: string
      }
      pickupPoints: {
        points: {
          paginatorInfo: PickupPointPaginatorInfo
          data: PickupPointMarker[]
        }
      }
    }
  } | null
}

export interface GetPickupPointMarkersVariables {
  sessionId: string
  filters?: PickupPointFilterInput
  sortBy?: PickupPointSortInput | null
  first: number
  page?: number
}

export interface GetPickupPointDetailsQuery {
  session: {
    id: string
    pickupPoint: {
      pickupPoint: PickupPointDetails | null
    }
  } | null
}

export interface GetPickupPointDetailsVariables {
  sessionId: string
  id: string
}

export interface GetPickupPointDetailsByPidQuery {
  session: {
    id: string
    pickupPoint: {
      pickupPointByPid: PickupPointDetails | null
    }
  } | null
}

export interface GetPickupPointDetailsByPidVariables {
  sessionId: string
  pid: number
}
