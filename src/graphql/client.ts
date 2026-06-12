import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client"

export const client = new ApolloClient( {
  link: new HttpLink( { uri: "https://api.beta.deliverygateway.io/graphql/public" } ),
  cache: new InMemoryCache(),
} )
