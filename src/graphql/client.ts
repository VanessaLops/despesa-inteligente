import { ApolloClient, InMemoryCache, HttpLink, ApolloLink } from '@apollo/client'
import AsyncStorage from '@react-native-async-storage/async-storage'

const httpLink = new HttpLink({
  uri: process.env.GRAPHQL_URL || 'http://localhost:4000/graphql',
  credentials: 'include',
})

const authLink = new ApolloLink(async (operation, forward) => {
  const token = await AsyncStorage.getItem('auth_token')

  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : '',
    },
  })

  return forward(operation)
})

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
})
