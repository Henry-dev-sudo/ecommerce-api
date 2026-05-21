import { Request, Response } from "express";
import { CategoryService } from "../services/Category.services";
import { ICategory } from "../interfaces/Category.interface";

export class CategoryController {

    private categoryService: CategoryService;

    constructor(categoryService: CategoryService) {
        this.categoryService = categoryService;
    }

    async getAllCategories(req: Request, res: Response) {
        const categories = await this.categoryService.getAllCategories();
        res.status(200).json({ data: categories });
    }

    async getCategoryById(req: Request, res: Response) {
        const { id } = req.params;
        const category = await this.categoryService.getCategoryById(id);

        if (!category) {
            res.status(404).json({ message: "Categoría no encontrada" });
            return;
        }

        res.status(200).json({ data: category });
    }

    async createCategory(req: Request, res: Response) {
        const data: ICategory = req.body;
        await this.categoryService.createCategory(data);
        res.status(201).json({ message: "Categoría creada correctamente" });
    }

    async updateCategory(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const data: Partial<ICategory> = req.body;
            const updated = await this.categoryService.updateCategory(id, data);
            res.status(200).json({ message: "Categoría actualizada correctamente", data: updated });
        } catch (error: any) {
            res.status(404).json({ message: error.message });
        }
    }

    async deleteCategory(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.categoryService.deleteCategory(id);
            res.status(200).json({ message: "Categoría eliminada correctamente" });
        } catch (error: any) {
            res.status(404).json({ message: error.message });
        }
    }
}