import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('shakti')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  address: string;
}
