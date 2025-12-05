import { gql } from "apollo-server";



export const typeDefs = gql`
  input RegisterInput {
    username: String!
    email: String!
    password: String!
  }
  input LoginInput {
    username: String!
    email: String!
    password: String!
  }
  #input CreateProjectInput {}input UpdateTaskInput {}
  type User {
    _id: ID!
    username: String!
    email: String!
    password: String!
    createdAt: String!
  }
  type Projects {
    _id: ID!
    name: String!
    description: String!
    startDate: String!
    endDate: String!
    owner: ID!
    members: [ID]!
  }

  type Tasks {
    _id: ID!
    title: String!
    projectId: ID!
    assignedTo: ID
    status: String!
    priority: String!
    dueDate: String!
  }

  type AuthPayload {
    token: String
  }

  type Query {
    myProjects: [Projects]!
    #projectDetails(projectId: ID!): Projects!
    #users: [User]!
    #me: User
    #videoGames: [VideoGame]!
    #videoGame(id: ID!): VideoGame
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    #addVideoGame(name: String!, platform: String!, date: String!): VideoGame!
    #addVideoGameToMyLibrary(videoGameId: ID!): User!
  }
`;