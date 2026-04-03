import { Request, Response } from "express";
import { IProductsService } from "./products.service";
import { createProductSchema, listProductsQuerySchema, productIdParamSchema, updateProductSchema } from "./products.validators";

export class ProductsController {
   constructor(private readonly service: IProductsService) {}

   async list(req: Request, res: Response): Promise<void> {
      const query = listProductsQuerySchema.parse(req.query);
      const result = await this.service.list(query);
      res.status(200).json(result);
   }

   async getById(req: Request, res: Response): Promise<void> {
      const { id } = productIdParamSchema.parse(req.params);
      const result = await this.service.getById(id);
      res.status(200).json(result);
   }

   async create(req: Request, res: Response): Promise<void> {
      const body = createProductSchema.parse(req.body);
      const result = await this.service.create(body);
      res.status(201).json(result);
   }

   async update(req: Request, res: Response): Promise<void> {
      const { id } = productIdParamSchema.parse(req.params);
      const body = updateProductSchema.parse(req.body);
      const result = await this.service.update(id, body);
      res.status(200).json(result);
   }

   async remove(req: Request, res: Response): Promise<void> {
      const { id } = productIdParamSchema.parse(req.params);
      await this.service.delete(id);
      res.status(204).send()
   }
}