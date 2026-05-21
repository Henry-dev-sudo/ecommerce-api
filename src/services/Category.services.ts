import { Category } from "../entities/category.entity";
import { Database } from "../database/db";
import { ICategory } from "../interfaces/Category.interface";

export class CategoryService {

    private database = Database.getDataBaseInstance();

    private categoryRepository = this.database
        .getDataSource()
        .getRepository(Category);

    getAllCategories() {
        return this.categoryRepository.find();
    }

    async getCategoryById(id: string) {
        const category = await this.categoryRepository.findOneBy({ id });

        if (!category) return null;

        return category;
    }

    createCategory(data: ICategory) {
        const category = new Category();
        category.nombre = data.nombre;
        category.descripcion = data.descripcion ?? "";
        return this.categoryRepository.save(category);
    }

    async updateCategory(id: string, data: Partial<ICategory>) {
        const category = await this.categoryRepository.findOneBy({ id });

        if (!category) throw new Error("Categoría no encontrada");

        Object.assign(category, data);
        return this.categoryRepository.save(category);
    }

    async deleteCategory(id: string) {
        const category = await this.categoryRepository.findOneBy({ id });

        if (!category) throw new Error("Categoría no encontrada");

        await this.categoryRepository.remove(category);
    }
}