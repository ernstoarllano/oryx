import { GraphQLClient } from 'graphql-request';

const GRAPHQL_ENDPOINT = 'https://graphqlzero.almansi.me/api';

export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT, {});
