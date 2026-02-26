import { Router } from "express";
import { authenticate } from "../../shared/middlewares/auth.middleware";
import { PaymentController } from "./contollers/payment.controller";


const router = Router();
const controller = new PaymentController();

router.use(authenticate);

router.post("/", controller.process);

export default router;
