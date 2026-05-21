import "dotenv/config";
import express, { Request, Response } from "express";
import "reflect-metadata";

import { Database } from "./database/db";
import userRouter from "./routes/user.route";
import categoryRouter from "./routes/Category.routes";

const app = express();

// Middleware para recibir JSON
app.use(express.json());

// Rutas
app.use("/api", userRouter);
app.use("/api", categoryRouter);

async function main(): Promise<void> {
    const db: Database = Database.getDataBaseInstance();
    await db.init();
}

// Ruta principal
app.get(
    "/",
    (req: Request, res: Response): Response => res.send("Hello World!")
);

app.listen(3000, async () => {
    console.log("Servidor iniciado en el puerto 3000");
    await main();
});