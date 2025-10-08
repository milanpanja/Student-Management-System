import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Repository } from 'typeorm';
import { StudentEntity } from './entities/student.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class StudentService {
  studentRepository: any;


  constructor(
    @InjectRepository(StudentEntity)
    private readonly studentRepo: Repository<StudentEntity>
  ) { }

  create(createStudentDto: CreateStudentDto) {
    const student = this.studentRepo.create(createStudentDto)
    return this.studentRepo.save(student)
  }

  async findAll() {
    const result = await this.studentRepo.find(
      { relations: ['address', 'educations'], }
    );
    if (result.length == 0) {
      throw new NotFoundException('No users found!')
    }
    return result
  }

  async findOne(studentId: string) {
    const student = await this.studentRepo.findOne({
      where: { id: studentId },
      relations: ['address', 'educations'],
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }

    return student;
  }

  async findByEmail(emailId: string) {
    return await this.studentRepository.findOne({
      where: { emailId },
    });
  }



  update(id: string, updateStudentDto: UpdateStudentDto) {
     return this.studentRepo.update(id,{
      firstName: updateStudentDto.firstName,
      middleName: updateStudentDto.middleName,
      lastName: updateStudentDto.lastName,
      emailId: updateStudentDto.emailId,
      updatedAt: updateStudentDto.updatedAt,
      updatedBy: updateStudentDto.updatedBy,
     })
  }

  async remove(action: 'soft' | 'hard', id: string) {
  const student = await this.findOne(id);

  if (!student) {
    throw new NotFoundException('User not found!');
  }

  if (action === 'hard') {
    return this.studentRepo.remove(student);
  }

  // Soft delete
  student.deletedAt = new Date();
  return this.studentRepo.save(student);
}

}
