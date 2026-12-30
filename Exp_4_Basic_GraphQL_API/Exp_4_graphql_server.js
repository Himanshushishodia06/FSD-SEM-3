const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    course: String!
  }

  type Query {
    hello: String
    greet(name: String!): String
    students: [Student]
  }

  type Mutation {
    addStudent(name: String!, course: String!): Student
  }
`);

const students = [
  { id: '1', name: 'Alice', course: 'Computer Science' },
  { id: '2', name: 'Bob', course: 'Mathematics' },
];
let nextStudentId = students.length + 1;

const root = {
  hello: () => 'Hello, GraphQL World!',
  greet: ({ name }) => `Hello, ${name}!`,
  students: () => students,
  addStudent: ({ name, course }) => {
    const student = {
      id: String(nextStudentId++),
      name,
      course,
    };
    students.push(student);
    return student;
  },
};

const app = express();
const port = process.env.PORT || 3000;

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  }),
);

const server = app.listen(port, () => {
  console.log(`GraphQL server running at http://localhost:${port}/graphql`);
});

function stopServer() {
  server.close((error) => {
    if (error) {
      console.error('Failed to stop server:', error);
      process.exitCode = 1;
      return;
    }
    console.log('Server stopped.');
  });
}

process.once('SIGINT', stopServer);
process.once('SIGTERM', stopServer);
