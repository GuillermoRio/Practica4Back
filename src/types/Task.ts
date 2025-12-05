import { ObjectId } from "mongodb"

export type Tasks = {
    _id: ObjectId
    title: string,
    projectId: ObjectId,
    assignedTo: ObjectId,
    status: string,//["PENDING", "IN_PROGRESS", "COMPLETED"]), default PENDING.
    priority: string,// (Enum: ["LOW", "MEDIUM", "HIGH"]).
    dueDate: Date
}