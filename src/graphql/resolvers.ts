import { getDB } from "../db/mongo"
import { IResolvers } from "@graphql-tools/utils";
import { createUser, getUsers, validateUser } from "../collections/users";
import { signToken } from "../auth";
import { Projects } from "../types/Projects";
import { crearProject, getMyProjects, modificarProject, proDelete, proDetails } from "../collections/proyects";

const db = getDB();

type ArgsRegister = {
  input: {
    username: string,
    email: string;
    password: string;
  };
};

type ArgsLogin = {
  input: {
    email: string;
    password: string;
  };
};


export const resolvers: IResolvers = {
  Query: {
    myProjects: async (_,__, {user}) => {
      if (!user) return new Error("No estas autenticado");
      return getMyProjects(user._id)
    },
    projectDetails: async (_,{projectId}, {user}) => {
      if (!user) return new Error("No estas autenticado");
      return proDetails(projectId)
    },
    users: async (_,__,{user}) => {
      if (!user) return new Error("No estas autenticado");
      return await getUsers();
    },
  },

  Mutation: {
    register: async (
      _,
      { input }: ArgsRegister
    ) => {
      const { username, email, password } = input;
      const userId = await createUser(username, email, password);
      return {
        token: signToken(userId),
      };
    },
    login: async (
      _,
      { input }: ArgsLogin
    ) => {
      const { email, password } = input;
      const user = await validateUser(email, password);
      if (!user) return new Error("Invalid credentials");
      return {
        token: signToken(user._id.toString()),
      }
    },
    createProject: async (_, {input}, {user}) => {
      if (!user) return new Error("No estas autenticado");
      const { name, description, endDate} = input
      return await crearProject(name, description, endDate, user._id)
    },
    updateProject: async (_, { id, input }, { user }) => {
      if (!user) return new Error("No estás autenticado");
      return await modificarProject(id, input, user._id.toString());
    },
    deleteProject: async (_,{name}, {user}) => {
      if (!user) return new Error("No estas autenticado");
      return await proDelete(name, user._id.toString());
     }
  },
};