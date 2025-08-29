// backend/src/modules/catalog/catalog.routes.ts
import { Router } from "express";
import {createCatalog, getCatalogById, listCatalogs, updateCatalog, deleteCatalog} from "./catalog.controller";

const router = Router();

// Each route should point to a specific controller method
router.post("/", createCatalog);
router.get("/", listCatalogs);
router.get("/:id", getCatalogById);
router.put("/:id", updateCatalog);
router.delete("/:id", deleteCatalog);

export default router;
