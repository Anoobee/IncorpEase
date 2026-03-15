import {Router} from "express";
import {
  login,
  getAllCompanies,
  getCompany,
} from "../controllers/admin.controller";
import {authenticateAdmin} from "../middleware/auth.middleware";
import {validate} from "../middleware/validate.middleware";
import {adminLoginSchema, idParamSchema} from "../schemas";

const router: Router = Router();

router.post("/login", validate(adminLoginSchema), login);

router.get("/companies", authenticateAdmin, getAllCompanies);

router.get(
  "/companies/:id",
  authenticateAdmin,
  validate(idParamSchema, "params"),
  getCompany,
);

export default router;
