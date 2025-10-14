import type { GetTodosQuery } from 'types/gql/graphql';

export type Todo = NonNullable<NonNullable<GetTodosQuery['todos']>['data']>[number];
