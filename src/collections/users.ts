import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import bcrypt from "bcryptjs";
import { User } from "../types/Users";
import { user_col } from "../utils";


export const createUser = async (username: string, email: string, password: string) => {
    const toEncriptao = await bcrypt.hash(password, 10);
    const db = getDB();
    const result = await db.collection<User>(user_col).insertOne({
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
    const user = await db.collection<User>(user_col).findOne({email});
    if( !user ) return null;

    const laPassEsLaMismaMismita = await bcrypt.compare(password, user.password);
    if(!laPassEsLaMismaMismita) return null;

    return user;
};


export const findUserById = async (id: string) => {
    const db = getDB();
    return await db.collection<User>(user_col).findOne({_id: new ObjectId(id)})
}

export const getUsers = async () => {
    const db = getDB();
    const users = await db.collection<User>(user_col).find().toArray()
    return users
    /*Quise probarlo no salie bien
    project({
        _id: 1,
        username: 1,
        email: 1,
        password: 0,
        createdAt: 1
    })
    */
}