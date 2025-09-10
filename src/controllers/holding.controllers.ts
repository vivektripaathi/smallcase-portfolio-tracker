import { Request, Response, NextFunction } from "express";
import { randomUUID } from "crypto";
import { HoldingDao } from "../dao/holdingDao.js";
import { StockDao } from "../dao/stockDao.js";
import {HoldingDomainModel } from '../models/holding.model.js'

export class HoldingController{
    protected readonly holdingDao;
    protected readonly stockDao;
    constructor() {
        this.holdingDao = new HoldingDao();
        this.stockDao = new StockDao();
    }

    async create(req: Request, res: Response, next: NextFunction) {
        const { stock_ticker, price, shares, trade_type } = req.body;

        if(!stock_ticker || !price|| !shares|| !trade_type || typeof stock_ticker !== "string" || typeof price !== "number" ||  typeof shares !== "number" ||  typeof trade_type !== "string") {
            return res.status(400).json({"message": "all fields are required"});
        }

        const haveSomeHoldings = await this.holdingDao.getByTicker(stock_ticker);
        let payload =  {};

        if(haveSomeHoldings) {
            payload = {
                average_buy_price: ((haveSomeHoldings.average_buy_price * haveSomeHoldings.shares) + (price*shares))/(haveSomeHoldings.shares + shares),
                shares: haveSomeHoldings.shares + shares,
            }
            const updated = await this.holdingDao.findByTickerAndUpdate(stock_ticker, payload as Partial<HoldingDomainModel>);
            return res.status(201).json(updated);
        }
        payload = {
            _id: randomUUID(),
            stock_ticker,
            average_buy_price: (price*shares)/shares,
            shares,
            trade_type
        }
        const createdHolding = await this.holdingDao.create(payload as HoldingDomainModel);
        return res.status(201).json(createdHolding);
        }

    async getAll(req: Request, res: Response, next: NextFunction) {
        const holdings = await this.holdingDao.getAll();
        return res.status(200).json(holdings);
    }

    async getReturns(req: Request, res: Response, next: NextFunction) {
        const holdings = await this.holdingDao.getAll();
        let returns = 0;
        for (let index = 0; index < holdings.length; index++) {
            returns += (100 - holdings[index].average_buy_price)*holdings[index].shares;
        }
        return res.status(200).json(returns);
    }
}
