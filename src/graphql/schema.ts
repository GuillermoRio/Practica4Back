import { gql } from "apollo-server";



export const typeDefs = gql`
  input RegisterInput {
    username: String!
    email: String!
    password: String!
  }
  input LoginInput {
    email: String!
    password: String!
  }
  input CreateProjectInput {
    name: String!
    description: String!
    endDate: String!
  }
  input UpdateProjectInput {
    name: String
    description: String
    startDate: String
    endDate: String
    members: [ID!]
  }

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
    projectDetails(projectId: ID!): Projects!
    users: [User]!
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    
    createProject(input: CreateProjectInput!): Projects!
    updateProject(id: ID!, input: UpdateProjectInput!): Projects!
    deleteProject(name: String!): Projects!
    #addVideoGameToMyLibrary(videoGameId: ID!): User!
  }
`;