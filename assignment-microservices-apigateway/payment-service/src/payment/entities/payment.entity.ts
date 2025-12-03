import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  bookingId: string;

  @Column()
  userId: string;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column({
    type: 'enum',
    enum: ['initiated', 'completed', 'failed'],
    default: 'initiated',
  })
  status: 'initiated' | 'completed' | 'failed';

  @Column({
    type: 'enum',
    enum: ['credit_card', 'upi', 'net_banking'],
  })
  paymentMethod: 'credit_card' | 'upi' | 'net_banking';

  @CreateDateColumn()
  createdAt: Date;
}
