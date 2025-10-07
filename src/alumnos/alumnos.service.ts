import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlumnoDto } from './dto/create-alumno.dto';
import { UpdateAlumnoDto } from './dto/update-alumno.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Alumno } from './entities/alumno.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AlumnosService {
  constructor(
    @InjectRepository(Alumno)
    private readonly alumnoRepository: Repository<Alumno>
  ){}

  create(createAlumnoDto: CreateAlumnoDto) {
    const alumno = this.alumnoRepository.create(createAlumnoDto);
    return this.alumnoRepository.save(alumno);
  }

  findAll() {
    return this.alumnoRepository.find();
  }

  async findOne(id: string) {
    const alumnoExist = await this.alumnoRepository.findOneBy({id});
    if(!alumnoExist)
      throw new NotFoundException(`Alumno con ID: ${id} no encontrado.`);
    return alumnoExist;
  }

  async update(id: string, updateAlumnoDto: UpdateAlumnoDto) {
    const alumno = await this.alumnoRepository.preload({
      id,
      ...updateAlumnoDto
    })
    if(!alumno)
      throw new NotFoundException(`Alumno con ID: ${id} no encontrado.`);
    return this.alumnoRepository.save(alumno);
  }

  async remove(id: string) {
    const result = await this.alumnoRepository.delete(id);
    if(result.affected === 0)
      throw new NotFoundException(`Alumno con ID: ${id} no encontrado o ya eliminado.`)
    return { message: 'Eliminado exitosamente.'}
  }
}