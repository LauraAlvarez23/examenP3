import  type { Request, Response } from "express";
import { Category } from "../models";
import { CreateCategoryDTO } from "../dtos/categorys/CreateCategoryDTO";
import { CategoryResponseDTO } from "../dtos/categorys/CategoryResponseDTO";

export class Categorycontroller {
    public async createCategory(req:Request, res:Response) {
        try {
            const {id, name, description} = req.body;
            const existingName = await Category.findOne({where:{name}});

            if(!id || !name || !description){
                return res.status(400).json({message: 'invalid fields'})
            }

            if(existingName){
                return res.status(409).json({message: 'that name already exist'})
            }

            const category = await Category.create(req.body);

            res.status(201).json({id, name, description});
        }catch(error){
            res.status(500).json({ message: "internal server error"});
        }
    }

    public async getCategories(req:Request, res: Response) {
        try {
            const limit = Number(req.query.limit ?? 10);
            const page = Number(req.query.page ?? 1);

            if(limit < 0 || typeof limit !== "number" || page < 0 || typeof page !== "number"){
                return res.status(400).json({ message: "invalid limit or page"})
            }

            const offset = (page - 1) * limit;
            const categories = await Category.findAll({ limit, offset});
            const count = await Category.count();

            const totalPages = Number(count)/Number(limit);

            res.status(200).json({
                data: categories,
                page, 
                limit,
                count,
                totalPages
            })
        }catch (error) {
            res.status(500).json({ message: "internal server error"});
        }
    }
}