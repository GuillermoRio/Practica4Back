import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import { proy_col} from "../utils";
import { Projects } from "../types/Projects";


export const getProyWithId = async (id: string) => {
    const db = getDB()
    return await db.collection(proy_col).findOne({_id: new ObjectId(id)})
}

export const crearProject =  async (name: string, description: string, endDate: string, owner: string) => {
    const db = getDB()
    const result = await db.collection(proy_col).insertOne({
        name,
        description,
        startDate: new Date,
        endDate,
        members: [],
        owner
    })

    const newProyect = await getProyWithId(result.insertedId.toString())
    return newProyect
}

export const modificarProject = async (projectId: string, input: any, userId: string) => {
    const db = getDB();
    const projectObjectId = new ObjectId(projectId);
    const userObjectId = new ObjectId(userId);
  
    const project = await db.collection(proy_col).findOne({ 
        _id: projectObjectId 
    });
  
    if (!project) throw new Error("Proyecto no encontrado");
    if (!project.owner.equals(userObjectId)) {
        throw new Error("Solo el owner puede editar este proyecto");
    }
    const updateData: any = {};
  
    if (input.name !== undefined) updateData.name = input.name;
    if (input.description !== undefined) updateData.description = input.description;
    if (input.startDate !== undefined) updateData.startDate = new Date(input.startDate);
    if (input.endDate !== undefined) updateData.endDate = new Date(input.endDate);
    if (input.members !== undefined) {
        updateData.members = input.members.map((id: string) => new ObjectId(id));
    }
    
    await db.collection(proy_col).updateOne(
        { _id: projectObjectId },
        { $set: updateData }
    );
  
  return await db.collection(proy_col).findOne({ _id: projectObjectId });
};

export const getMyProjects = async (user: string) => {
    const db = getDB()
    const userObjectId = new ObjectId(user);
  
    const projects = await db.collection(proy_col)
        .find({
        $or: [
            { owner: userObjectId },    
            { members: userObjectId }  
        ]
        })
        .toArray();
    
    return projects;
}

export const  proDetails = async (proID: string) => {
    const db = getDB()
    return await db.collection(proy_col).findOne({
        name: new ObjectId(proID)
    })
}

export const proDelete = async (proName: string, userId: string) => {
    const db = getDB();
    const project = await db.collection(proy_col).findOne({ 
        name: proName 
    });
    if (!project) return new Error("Proyecto no encontrado");
    
    if (!project.owner.equals(userId)) {
        return new Error("Solo el owner puede eliminar este proyecto");
    }
    
    await db.collection(proy_col).deleteOne({
        name: proName
    });
    
    return project;
};