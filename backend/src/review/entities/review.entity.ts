import { Apartman } from "src/apartman/entities/apartman.entity";
import { User } from "src/user/entities/user.entity";
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from "typeorm";
@Entity()
export class Review {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    text!: string;

    @Column()
    point!: number;

    @ManyToOne(() => User, user => user.reviews)
    user!: User;

    @ManyToOne(() => Apartman, apartman => apartman.reviews)
    apartman!: Apartman;
}
