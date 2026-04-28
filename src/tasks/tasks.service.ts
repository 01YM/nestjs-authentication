import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SecureNote } from './entities/secure-note.entity';

@Injectable()
export class TasksService {

  private tasks = [
  { id: 1, title: 'Clean the room', completed: false },
  { id: 2, title: 'Organize inventory', completed: true },
  ];

  findAll() {
    return this.tasks;
  }

  getAdminOnlyMessage() {
    return { message: 'Only admins can see this secret task data' };
  }

  constructor(
    @InjectRepository(SecureNote)
    private readonly secureNoteRepository: Repository<SecureNote>,
  ) {}

  async createSecureNote() {
    const note = this.secureNoteRepository.create({
      title: 'Test note',
      secretText: 'This is sensitive data',
    });

    return this.secureNoteRepository.save(note);
  }

  async getSecureNotes() {
    return this.secureNoteRepository.find();
  }
}