import {Router} from "express";
import {
  createCompany,
  getCompany,
  updateCompany,
  addShareholders,
  completeCompany,
} from "../controllers/company.controller";
import {validate} from "../middleware/validate.middleware";
import {
  createCompanySchema,
  updateCompanySchema,
  createShareholdersSchema,
  idParamSchema,
} from "../schemas";

const router: Router = Router();

router.post("/", validate(createCompanySchema), createCompany);

router.get("/:id", validate(idParamSchema, "params"), getCompany);

router.put(
  "/:id",
  validate(idParamSchema, "params"),
  validate(updateCompanySchema),
  updateCompany,
);

router.post(
  "/:id/shareholders",
  validate(idParamSchema, "params"),
  validate(createShareholdersSchema),
  addShareholders,
);

router.put("/:id/complete", validate(idParamSchema, "params"), completeCompany);

export default router;
