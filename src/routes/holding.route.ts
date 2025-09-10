import { Router } from "express";
import { HoldingController } from "../controllers/holding.controllers.js";

const router = Router();

const holdingController = new HoldingController();

export default router
    .get('', holdingController.getAll.bind(holdingController))
    .get('/returns', holdingController.getReturns.bind(holdingController))
    .post('/', holdingController.create.bind(holdingController))