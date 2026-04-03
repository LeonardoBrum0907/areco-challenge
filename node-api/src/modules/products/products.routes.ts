import { Router } from "express";
import { ProductsController } from "./products.controller";
import { ProductRepository } from "./products.repository";
import { ProductsService } from "./products.service";
import { asyncHandler } from "../../utils/async-handler";

const repository = new ProductRepository();
const service = new ProductsService(repository);
const controller = new ProductsController(service);

export const productsRoutes = Router();

productsRoutes.get("/", asyncHandler((req, res) => controller.list(req, res)));
productsRoutes.get("/:id", asyncHandler((req, res) => controller.getById(req, res)));
productsRoutes.post("/", asyncHandler((req, res) => controller.create(req, res)));
productsRoutes.put("/:id", asyncHandler((req, res) => controller.update(req, res)));
productsRoutes.patch("/:id", asyncHandler((req, res) => controller.update(req, res)));
productsRoutes.delete("/:id", asyncHandler((req, res) => controller.remove(req, res)));