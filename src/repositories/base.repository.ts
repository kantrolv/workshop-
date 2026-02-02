import { Model, Document, FilterQuery, UpdateQuery } from 'mongoose';

export interface IBaseRepository<T extends Document> {
    create(data: Partial<T>): Promise<T>;
    findAll(filter?: FilterQuery<T>, options?: any): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    update(id: string, data: UpdateQuery<T>): Promise<T | null>;
    delete(id: string): Promise<T | null>;
}

export abstract class BaseRepository<T extends Document> implements IBaseRepository<T> {
    constructor(private readonly model: Model<T>) { }

    async create(data: Partial<T>): Promise<T> {
        const createdEntity = new this.model(data);
        return await createdEntity.save();
    }

    async findAll(filter: FilterQuery<T> = {}, options: any = {}): Promise<T[]> {
        // Basic implementation, will enhance for pagination later
        const query = this.model.find(filter);

        if (options.sort) {
            query.sort(options.sort);
        }

        if (options.skip) {
            query.skip(options.skip);
        }

        if (options.limit) {
            query.limit(options.limit);
        }

        return await query.exec();
    }

    async findById(id: string): Promise<T | null> {
        return await this.model.findById(id).exec();
    }

    async update(id: string, data: UpdateQuery<T>): Promise<T | null> {
        return await this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true }).exec();
    }

    async delete(id: string): Promise<T | null> {
        return await this.model.findByIdAndDelete(id).exec();
    }
}
