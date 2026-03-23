import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { AppService } from './app.service';
import { Student } from './user.entity';

@Controller('/users')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post()
  async register_user(@Body() dto: Student) {
    return this.appService.save_user1(dto);
  }
  @Get('/getuser')
  async allofdata() {
    return await this.appService.all_student();
  }
  @Delete('/raw/:id')
  async gonealldata(@Param('id') id: number) {
    return await this.appService.delete1(id);
  }
}
