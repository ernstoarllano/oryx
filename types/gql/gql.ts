/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
  '\n  query GetTodos($options: PageQueryOptions) {\n    todos(options: $options) {\n      data {\n        id\n        title\n        completed\n      }\n    }\n  }\n': typeof types.GetTodosDocument;
  '\n  mutation CreateTodo($input: CreateTodoInput!) {\n    createTodo(input: $input) {\n      id\n      title\n    }\n  }\n': typeof types.CreateTodoDocument;
  '\n  mutation UpdateTodo($id: ID!, $input: UpdateTodoInput!) {\n    updateTodo(id: $id, input: $input) {\n      id\n      title\n    }\n  }\n': typeof types.UpdateTodoDocument;
  '\n  mutation DeleteTodo($id: ID!) {\n    deleteTodo(id: $id)\n  }\n': typeof types.DeleteTodoDocument;
  '\n  query GetUsers($options: PageQueryOptions) {\n    users(options: $options) {\n      data {\n        id\n        name\n        username\n        email\n      }\n      meta {\n        totalCount\n      }\n    }\n  }\n': typeof types.GetUsersDocument;
  '\n  query GetUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      username\n      email\n      phone\n      website\n    }\n  }\n': typeof types.GetUserDocument;
  '\n  mutation CreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n': typeof types.CreateUserDocument;
  '\n  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {\n    updateUser(id: $id, input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n': typeof types.UpdateUserDocument;
  '\n  mutation DeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n': typeof types.DeleteUserDocument;
};
const documents: Documents = {
  '\n  query GetTodos($options: PageQueryOptions) {\n    todos(options: $options) {\n      data {\n        id\n        title\n        completed\n      }\n    }\n  }\n':
    types.GetTodosDocument,
  '\n  mutation CreateTodo($input: CreateTodoInput!) {\n    createTodo(input: $input) {\n      id\n      title\n    }\n  }\n':
    types.CreateTodoDocument,
  '\n  mutation UpdateTodo($id: ID!, $input: UpdateTodoInput!) {\n    updateTodo(id: $id, input: $input) {\n      id\n      title\n    }\n  }\n':
    types.UpdateTodoDocument,
  '\n  mutation DeleteTodo($id: ID!) {\n    deleteTodo(id: $id)\n  }\n': types.DeleteTodoDocument,
  '\n  query GetUsers($options: PageQueryOptions) {\n    users(options: $options) {\n      data {\n        id\n        name\n        username\n        email\n      }\n      meta {\n        totalCount\n      }\n    }\n  }\n':
    types.GetUsersDocument,
  '\n  query GetUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      username\n      email\n      phone\n      website\n    }\n  }\n':
    types.GetUserDocument,
  '\n  mutation CreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n':
    types.CreateUserDocument,
  '\n  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {\n    updateUser(id: $id, input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n':
    types.UpdateUserDocument,
  '\n  mutation DeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n': types.DeleteUserDocument
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query GetTodos($options: PageQueryOptions) {\n    todos(options: $options) {\n      data {\n        id\n        title\n        completed\n      }\n    }\n  }\n'
): (typeof documents)['\n  query GetTodos($options: PageQueryOptions) {\n    todos(options: $options) {\n      data {\n        id\n        title\n        completed\n      }\n    }\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateTodo($input: CreateTodoInput!) {\n    createTodo(input: $input) {\n      id\n      title\n    }\n  }\n'
): (typeof documents)['\n  mutation CreateTodo($input: CreateTodoInput!) {\n    createTodo(input: $input) {\n      id\n      title\n    }\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateTodo($id: ID!, $input: UpdateTodoInput!) {\n    updateTodo(id: $id, input: $input) {\n      id\n      title\n    }\n  }\n'
): (typeof documents)['\n  mutation UpdateTodo($id: ID!, $input: UpdateTodoInput!) {\n    updateTodo(id: $id, input: $input) {\n      id\n      title\n    }\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteTodo($id: ID!) {\n    deleteTodo(id: $id)\n  }\n'
): (typeof documents)['\n  mutation DeleteTodo($id: ID!) {\n    deleteTodo(id: $id)\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query GetUsers($options: PageQueryOptions) {\n    users(options: $options) {\n      data {\n        id\n        name\n        username\n        email\n      }\n      meta {\n        totalCount\n      }\n    }\n  }\n'
): (typeof documents)['\n  query GetUsers($options: PageQueryOptions) {\n    users(options: $options) {\n      data {\n        id\n        name\n        username\n        email\n      }\n      meta {\n        totalCount\n      }\n    }\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query GetUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      username\n      email\n      phone\n      website\n    }\n  }\n'
): (typeof documents)['\n  query GetUser($id: ID!) {\n    user(id: $id) {\n      id\n      name\n      username\n      email\n      phone\n      website\n    }\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation CreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n'
): (typeof documents)['\n  mutation CreateUser($input: CreateUserInput!) {\n    createUser(input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {\n    updateUser(id: $id, input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n'
): (typeof documents)['\n  mutation UpdateUser($id: ID!, $input: UpdateUserInput!) {\n    updateUser(id: $id, input: $input) {\n      id\n      name\n      username\n      email\n    }\n  }\n'];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  mutation DeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n'
): (typeof documents)['\n  mutation DeleteUser($id: ID!) {\n    deleteUser(id: $id)\n  }\n'];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> =
  TDocumentNode extends DocumentNode<infer TType, any> ? TType : never;
