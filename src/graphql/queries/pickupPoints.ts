import { gql } from '@apollo/client'

export const PICKUP_POINT_MARKER_FIELDS = gql`
  fragment PickupPointMarkerFields on PickupPoint {
    id
    pid
    name
    type
    isAvailable
    provider {
      name
      icon
    }
    operator {
      name
      icon
    }
    address {
      country
      state
      city
      postalCode
      addressLine1
      addressLine2
    }
    location {
      latitude
      longitude
    }
  }
`

export const PICKUP_POINT_OPENING_HOURS_FIELDS = gql`
  fragment PickupPointOpeningHoursFields on PickupPoint {
    openingHours {
      day
      start {
        hour
        minute
      }
      end {
        hour
        minute
      }
    }
    isOpenTwentyFourSeven
  }
`

export const GET_PICKUP_POINT_MARKERS = gql`
  ${PICKUP_POINT_MARKER_FIELDS}

  query GetPickupPointMarkers(
    $sessionId: ID!
    $filters: PickupPointFilterInput
    $sortBy: PickupPointSortInput
    $first: Int!
    $page: Int
  ) {
    session(id: $sessionId) {
      id
      pickupPoint {
        enabled
        merchant {
          id
          name
        }
        pickupPoints(filters: $filters, sortBy: $sortBy) {
          points(first: $first, page: $page) {
            paginatorInfo {
              count
              currentPage
              hasMorePages
              lastPage
              perPage
              total
            }
            data {
              ...PickupPointMarkerFields
            }
          }
        }
      }
    }
  }
`

export const GET_PICKUP_POINT_DETAILS = gql`
  ${PICKUP_POINT_MARKER_FIELDS}
  ${PICKUP_POINT_OPENING_HOURS_FIELDS}

  query GetPickupPointDetails($sessionId: ID!, $id: ID!) {
    session(id: $sessionId) {
      id
      pickupPoint {
        pickupPoint(id: $id) {
          ...PickupPointMarkerFields
          ...PickupPointOpeningHoursFields
          phone
        }
      }
    }
  }
`

export const GET_PICKUP_POINT_DETAILS_BY_PID = gql`
  ${PICKUP_POINT_MARKER_FIELDS}
  ${PICKUP_POINT_OPENING_HOURS_FIELDS}

  query GetPickupPointDetailsByPid($sessionId: ID!, $pid: Int!) {
    session(id: $sessionId) {
      id
      pickupPoint {
        pickupPointByPid(id: $pid) {
          ...PickupPointMarkerFields
          ...PickupPointOpeningHoursFields
          phone
        }
      }
    }
  }
`
