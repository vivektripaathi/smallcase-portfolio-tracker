import { model, Model, Schema } from 'mongoose';


export interface HoldingDomainModel {
    _id: string;
    stock_ticker: string;
    average_buy_price: number;
    shares: number;
    trade_type: string;
}

const HoldingSchema = new Schema<HoldingDomainModel>({
    _id: {
        type: String,
    },
    stock_ticker: {
        type: String,
    },
    average_buy_price: {
        type: Number,
    },
    shares: {
        type: Number,
    },
    trade_type: {
        type: String,
    }
}, {collection: "holdings"});

export const Holding: Model<HoldingDomainModel> = model('Holding', HoldingSchema);
