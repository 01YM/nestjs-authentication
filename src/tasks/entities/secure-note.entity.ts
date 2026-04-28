import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { EncryptionTransformer } from 'typeorm-encrypted';

@Entity()
export class SecureNote {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({
    type: 'varchar',
    transformer: new EncryptionTransformer({
      key: process.env.ENCRYPTION_KEY || '',
      algorithm: 'aes-256-gcm',
      ivLength: 16,
      iv: process.env.ENCRYPTION_IV || '',
    }),
  })
  secretText!: string;
}