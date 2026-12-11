import { Router } from "express";
import { Categorycontroller } from "../controllers/category.controller";
import { paginationValidator } from "../validators/pagination";
import { createCategoryValidator } from "../validators/category";
import { validate } from "../middlewares/validateData"; 

export class CategoryRoutes {
    static get router(): Router {
        const router = Router();
        const categoryController = new Categorycontroller();

        router.post('/', createCategoryValidator, validate, categoryController.createCategory)
        router.get('/', paginationValidator, validate, categoryController.getCategories)


        return router;
    }
}