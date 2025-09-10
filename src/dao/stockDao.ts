import { Stock, StockDomainModel } from "../models/stock.model.js";
import { BaseDao } from "./baseDao.js";

export class StockDao extends BaseDao<StockDomainModel>{
    constructor() {
        super(Stock)
    }
}