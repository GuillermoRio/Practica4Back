import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import bcrypt from "bcryptjs";
import { User } from "../types/Users";



const COLLECTION = "Users";


export const createUser = async (username: string, email: string, password: string) => {
    const db = getDB();
    const toEncriptao = await bcrypt.hash(password, 10);

    const result = await db.collection<User>(COLLECTION).insertOne({
        _id: new ObjectId(),
        username,
        email,
        password: toEncriptao,
        createdAt: new Date()
    });

    return result.insertedId.toString();
}

export const validateUser = async (email: string, password: string) => {
    const db = getDB();
    const user = await db.collection<User>(COLLECTION).findOne({email});
    if( !user ) return null;

    const laPassEsLaMismaMismita = await bcrypt.compare(password, user.password);
    if(!laPassEsLaMismaMismita) return null;

    return user;
};


export const findUserById = async (id: string) => {
    const db = getDB();
    return await db.collection<User>(COLLECTION).findOne({_id: new ObjectId(id)})
}