import { body } from "express-validator";

export const createCategoryValidator = [
    body('name').isString().notEmpty().withMessage('name is required'),
    body('description').notEmpty().withMessage("description is requiered")
]