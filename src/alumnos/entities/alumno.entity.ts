import { PrimaryGeneratedColumn, Column, Entity } from 'typeorm'

@Entity('alumnos')
export class Alumno {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  name: string;

  @Column('text')
  lastname: string;
  
  @Column('int')
  age: number;
}