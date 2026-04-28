import { Controller, Get, NotFoundException, UseGuards, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }
  @Get('error-test')
  errorTest() {
  throw new NotFoundException('This task was not found');
  }
  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  getAdminOnlyData() {
    return this.tasksService.getAdminOnlyMessage();
  }
  @Post('secure-note')
  createSecureNote() {
    return this.tasksService.createSecureNote();
  }

  @Get('secure-note')
  getSecureNotes() {
    return this.tasksService.getSecureNotes();
  }
}