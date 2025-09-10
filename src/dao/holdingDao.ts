import { Holding, HoldingDomainModel } from "../models/holding.model.js";
import { BaseDao } from "./baseDao.js";

export class HoldingDao extends BaseDao<HoldingDomainModel>{
    constructor() {
        super(Holding)
    }

    async getByTicker(ticker: string): Promise<HoldingDomainModel | null> {
        return await this.model.findOne({stock_ticker: ticker})
    }


    async findByTickerAndUpdate(ticker: string, payload: Partial<HoldingDomainModel>) {
        return await this.model.findOneAndUpdate(
            {stock_ticker: ticker},
            payload,
            {new: true}
        );
    }
}