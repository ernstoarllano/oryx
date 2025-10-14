import type { GetUsersQuery } from 'types/gql/graphql';

export type User = NonNullable<NonNullable<GetUsersQuery['users']>['data']>[number];
