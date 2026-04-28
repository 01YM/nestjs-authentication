import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { SecureNote } from './entities/secure-note.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SecureNote])],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}