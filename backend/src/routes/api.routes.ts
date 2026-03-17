import {Router} from "express";
import {getRoot, getHealth} from "../controllers/api.controller";

const router: Router = Router();

router.get("/", getRoot);
router.get("/health", getHealth);

export default router;
