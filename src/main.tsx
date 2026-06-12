import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { ApolloProvider } from "@apollo/client/react"
import { client } from './graphql/client.ts'
import { ErrorProvider } from './components/ErrorProvider'

import './index.css'

createRoot( document.getElementById( 'root' )! ).render(
  <StrictMode>
    <ErrorProvider>
      <ApolloProvider client={client}>
        <App />
      </ApolloProvider>
    </ErrorProvider>
  </StrictMode>,
)
