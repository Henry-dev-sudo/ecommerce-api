import "reflect-metadata";
import {DataSource} from "typeorm";
import dotenv from "dotenv"
import { User } from "../entities/user.entity"


dotenv.config()

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "1234",
  database: "ecommerce",
  entities: [User],
  synchronize: true
})