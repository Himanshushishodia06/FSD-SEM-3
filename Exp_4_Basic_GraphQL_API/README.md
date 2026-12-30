# Experiment 4: Basic GraphQL API

An in-memory GraphQL API built with Express, `express-graphql`, and `graphql`. GraphiQL is enabled at `/graphql`.

## Install and run

From the repository root:

```bash
cd Exp_4_Basic_GraphQL_API
npm install
node Exp_4_graphql_server.js
```

The server listens at `http://localhost:3000/graphql`. Stop it with Ctrl+C after testing.

## Ready-to-paste GraphiQL operations

Run each query in the GraphiQL editor:

```graphql
query {
  hello
}
```

```graphql
query {
  greet(name: "Ada")
}
```

```graphql
query {
  students {
    id
    name
    course
  }
}
```

```graphql
mutation AddStudent($name: String!, $course: String!) {
  addStudent(name: $name, course: $course) {
    id
    name
    course
  }
}
```

For the mutation, paste this into GraphiQL's **Query Variables** panel:

```json
{
  "name": "Charlie",
  "course": "Physics"
}
```

## Terminal test

The endpoint was tested with `curl.exe` POST requests containing JSON GraphQL queries. In PowerShell, piping the JSON body to `curl.exe --data-binary '@-'` preserves its quotes.

Exact captured terminal output:

```text
GraphQL server running at http://localhost:3000/graphql
--- hello ---
{"data":{"hello":"Hello, GraphQL World!"}}
--- greet ---
{"data":{"greet":"Hello, Ada!"}}
--- students ---
{"data":{"students":[{"id":"1","name":"Alice","course":"Computer Science"},{"id":"2","name":"Bob","course":"Mathematics"}]}}
--- addStudent ---
{"data":{"addStudent":{"id":"3","name":"Charlie","course":"Physics"}}}
--- students after addStudent ---
{"data":{"students":[{"id":"1","name":"Alice","course":"Computer Science"},{"id":"2","name":"Bob","course":"Mathematics"},{"id":"3","name":"Charlie","course":"Physics"}]}}
```

The same output is saved in `Exp_4_output.txt`.
