import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Category {

    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ unique: true })
    nombre!: string;

    @Column({ nullable: true })
    descripcion!: string;
}