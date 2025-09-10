import { Request, Response, NextFunction } from "express";
import { StockDao } from "../dao/stockDao.js";
import { randomUUID } from "crypto";

export class StockController{
    protected readonly stockDao;
    constructor() {
        this.stockDao = new StockDao();
    }

    async create(req: Request, res: Response, next: NextFunction) {
        const { ticker, current_price } = req.body;

        if(!ticker || !current_price || typeof ticker !== "string" || typeof ticker !== "string") {
            res.status(400).json({"message": "ticker and current_price is required"});
        }

        const createdStock = await this.stockDao.create({
            _id: randomUUID(),
            ticker,
            current_price
        })

        res.status(201).json(createdStock);
    }
}
