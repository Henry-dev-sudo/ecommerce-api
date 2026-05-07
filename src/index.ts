import express, {Request, Response} from "express"
import 'reflect-metadata'
import { Database } from "./database/db"
const app = express()

function main():void {
  const db: Database = Database.getDataBaseInstance();
  db.init();
}

app.get('/', (req: Request, res: Response): Response<any, Record<string, any>> => res.send('Hello World!'))

app.listen(3000, () => {
  console.log('Servidor iniciado en el puerto 3000');
  main();
})