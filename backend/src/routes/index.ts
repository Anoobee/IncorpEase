import {Router} from "express";
import apiRoutes from "./api.routes";
import companyRoutes from "./company.routes";
import adminRoutes from "./admin.routes";

const router: Router = Router();

router.use("/api", apiRoutes);
router.use("/api/companies", companyRoutes);
router.use("/api/admin", adminRoutes);

export default router;
