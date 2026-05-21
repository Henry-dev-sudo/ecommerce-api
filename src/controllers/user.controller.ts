import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { IUser } from "../interfaces/user.interfaces";
 
export class UserController {
 
    private userService: UserService;
 
    constructor(userService: UserService) {
        this.userService = userService;
    }
 
    async getAllUsers(req: Request, res: Response) {
        const users = await this.userService.getAllUsers();
        res.status(200).json({ data: users });
    }
 
    async getUserById(req: Request, res: Response) {
        const { id } = req.params;
        const user = await this.userService.getUserById(id);
        res.status(200).json({ data: user });
    }
 
    async createUser(req: Request, res: Response) {
        const user: IUser = req.body;
        await this.userService.createUser(user);
        res.status(201).json({ message: "Usuario creado correctamente" });
    }
 
    async updateUser(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const data: Partial<IUser> = req.body;
            const updated = await this.userService.updateUser(id, data);
            res.status(200).json({ message: "Usuario actualizado correctamente", data: updated });
        } catch (error: any) {
            res.status(404).json({ message: error.message });
        }
    }
 
    async deleteUser(req: Request, res: Response) {
        try {
            const { id } = req.params;
            await this.userService.deleteUser(id);
            res.status(200).json({ message: "Usuario eliminado correctamente" });
        } catch (error: any) {
            res.status(404).json({ message: error.message });
        }
    }
}
 