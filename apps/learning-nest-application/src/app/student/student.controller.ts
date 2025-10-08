import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Put,
} from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('student')
export class StudentController {
  studentRepository: any;
  constructor(private readonly studentService: StudentService) { }

  @Post('create')
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentService.create(createStudentDto);
  }

  @Get('filter')
  findAll() {
    return this.studentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') studentId: string) {
    return this.studentService.findOne(studentId);
  }



  @Get('email/:email')
  async findByEmail(@Param('email') email: string) {
    return this.studentService.findByEmail(email);
  }






  @Put('update/:id')
  async update(
    @Param('id') id: string,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    // Add updatedAt timestamp
    updateStudentDto = {
      ...updateStudentDto,
      updatedAt: new Date(),
      updatedBy: 'system',
    };
    const updatedStudent = await this.studentService.update(id, updateStudentDto);

    return {
      message: 'Student updated successfully',
      
    };
  
}


@Delete(':id/:action')
remove(
  @Param('id') id: string,
  @Param('action') action: 'soft' | 'hard',
) {
  return this.studentService.remove(action, id);
}

}
