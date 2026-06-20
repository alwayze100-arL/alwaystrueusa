import { Router, type IRouter } from "express";
import healthRouter from "./health";
import donorsRouter from "./donors";
import blogRouter from "./blog";
import newsRouter from "./news";
import contactRouter from "./contact";
import donationsRouter from "./donations";
import statsRouter from "./stats";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(donorsRouter);
router.use(blogRouter);
router.use(newsRouter);
router.use(contactRouter);
router.use(donationsRouter);
router.use(statsRouter);
router.use(adminRouter);

export default router;
