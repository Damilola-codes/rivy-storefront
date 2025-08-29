import { Request, Response } from "express";
import { Catalog } from "../catalog/catalog.model";
import { CatalogService } from "../../services/CatalogService";

const catalogService = new CatalogService();

// Create new catalog item
export const createCatalog = async (req: Request, res: Response) => {
  try {
    const { name, description, price, userId, category } = req.body;
    const catalog = await catalogService.createProduct({ name, description, price, userId, category });
    res.status(201).json(catalog);
  } catch (error: any) {
    res.status(500).json({ message: error.message || "Error creating catalog", error });
  }
};

export const listCatalogs = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;
    const offset = (page - 1) * limit;
    const where: any = {};
    const q = req.query.q as string;
    const category = req.query.category as string;
    const { minPrice, maxPrice } = req.query;
    const { Op } = require("sequelize");

    if (q) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${q}%` } },
        { description: { [Op.iLike]: `%${q}%` } },
      ];
    }
    if (category) {
      where.category = category;
    }
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) {
        where.price[Op.gte] = parseFloat(minPrice as string);
      }
      if (maxPrice) {
        where.price[Op.lte] = parseFloat(maxPrice as string);
      }
    }

    // Keep pagination and filtering logic for frontend optimization
    const { count: totalItems, rows: items } = await Catalog.findAndCountAll({
      where,
      limit,
      offset,
    });

    const totalPages = Math.ceil(totalItems / limit);
    const baseUrl = `${req.protocol}://${req.get("host")}${req.baseUrl}${req.path}`;
    const nextPage = page < totalPages ? `${baseUrl}?page=${page + 1}&limit=${limit}` : null;
    const prevPage = page > 1 ? `${baseUrl}?page=${page - 1}&limit=${limit}` : null;

    return res.json({
      totalItems,
      totalPages,
      currentPage: page,
      nextPage,
      prevPage,
      items,
    });
  } catch (error) {
    console.error("Error fetching catalog:", error);
    return res.status(500).json({ message: "Error fetching catalog" });
  }
};

// Get catalog item by ID
export const getCatalogById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const catalog = await catalogService.getProductById(Number(id));
    res.json(catalog);
  } catch (error: any) {
    res.status(404).json({ message: error.message || "Catalog item not found" });
  }
};

// Update catalog item
export const updateCatalog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, price, category } = req.body;
    const catalog = await catalogService.updateProduct(Number(id), { name, description, price, category });
    res.json(catalog);
  } catch (error: any) {
    res.status(404).json({ message: error.message || "Error updating catalog item" });
  }
};

// Delete catalog item
export const deleteCatalog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await catalogService.deleteProduct(Number(id));
    res.json({ message: "Catalog item deleted successfully" });
  } catch (error: any) {
    res.status(404).json({ message: error.message || "Error deleting catalog item" });
  }
};
