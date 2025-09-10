import { model, Model, Schema } from 'mongoose';


export interface StockDomainModel {
    _id: string;
    ticker: string;
    current_price: number;
}

const StockSchema = new Schema<StockDomainModel>({
    _id: {
        type: String,
    },
    ticker: {
        type: String,
    },
    current_price: {
        type: Number,
    }
}, {collection: "stocks"});

export const Stock: Model<StockDomainModel> = model('Stock', StockSchema);
