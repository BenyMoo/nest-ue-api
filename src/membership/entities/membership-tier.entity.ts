import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('membership_tiers')
export class MembershipTier {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  level: number;

  @Column({ name: 'cost_points' })
  costPoints: number;

  @Column({ name: 'duration_days' })
  durationDays: number;

  @Column({ type: 'json', nullable: true })
  privileges: any;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
