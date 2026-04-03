import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import careerRouter from "./career/index.js";
import skillsRouter from "./skill/index.js";
import scholarshipsRouter from "./scholarship/index.js";
import chatbotRouter from "./chatbot/index.js";
import emailRouter from "./email/index.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/career", careerRouter);
router.use("/skills", skillsRouter);
router.use("/scholarships", scholarshipsRouter);
router.use("/chatbot", chatbotRouter);
router.use("/email", emailRouter);

export default router;
