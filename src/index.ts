import express from "express"
import { AppDataSource } from "./database/db"
import userRoutes from "./routes/user.route"

const app = express()
app.use(express.json())

AppDataSource.initialize()
  .then(() => {
    console.log("DB conectada")

    app.use(userRoutes)

    app.listen(3000, () => {
      console.log("Servidor corriendo en http://localhost:3000")
    })
  })
  .catch((error: any) => console.log(error))