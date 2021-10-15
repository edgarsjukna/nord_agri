import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";

const API_URL = process.env.WP_API_URL;

const defaultOptions = {
  watchQuery: {
    fetchPolicy: "no-cache",
    errorPolicy: "ignore"
  },
  query: {
    fetchPolicy: "no-cache",
    errorPolicy: "all"
  }
};

const cache = new InMemoryCache({
  resultCaching: false
});

const link = createHttpLink({
  uri: API_URL
});

console.warn("process.env.WP_API_URL: ", API_URL);

const client = new ApolloClient({
  link,
  cache,
  defaultOptions
});

export default client;
