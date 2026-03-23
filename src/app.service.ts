import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(Student)
    private readonly studentrepo: Repository<Student>,
  ) {}

  async save_user1(dto: Student) {
    return await this.studentrepo.save(dto);
  }

  async all_student() {
    return await this.studentrepo.find();
  }
  async delete1(id: number) {
    return await this.studentrepo.delete(id);
  }
}
