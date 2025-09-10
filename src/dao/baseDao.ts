import { Model } from "mongoose";

export class BaseDao<T>{
    protected readonly model;

    constructor(model: Model<T>) {
        this.model = model
    }

    async create(data: T) {
        return await this.model.create(data);
    }

    async getAll() {
        return await this.model.find();
    }
}