import { gql } from 'apollo-server';

const typeDefs = gql`
  type Course {
    id: ID!
    longDescription: String!
    iconUrl: String!
    lessonsCount: Int!
    category: String!
    seqNo: Int!
    url: String!
    price: Float
    description: String!
    promo: Boolean
    lessons: [Lesson!]
  }

  type Lesson {
    id: ID!
    description: String!
    duration: String!
    seqNo: Int!
    courseId: Int!
    videoId: String
    course: Course
  }

  type User {
    id: ID!
    name: String!
    email: String
    createdAt: String
    updatedAt: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    courses: [Course!]!
    course(id: ID!): Course
    lessons(courseId: ID!): [Lesson!]!
    users: [User!]!
  }

  type Mutation {
    login(email: String!, password: String!): AuthPayload!
    updateCourse(id: ID!, longDescription: String, category: String): Course!
  }
`;

export default typeDefs;
