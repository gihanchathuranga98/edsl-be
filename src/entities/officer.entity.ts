import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { OfficerStationAssignment } from './officerStationAssignment.entity';
import { Designation } from './designation.entity';

@Entity()
export class Officer {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ unique: true })
  code!: number;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  basicSalary!: number;

  @OneToMany(
    () => OfficerStationAssignment,
    (assignment) => assignment.officer,
    { cascade: ['insert', 'update'] },
  )
  stations!: OfficerStationAssignment[];

  @ManyToOne(() => Designation)
  @JoinColumn()
  designation!: Designation;

  @DeleteDateColumn({ type: 'timestamptz' })
  deletedAt!: Date;

  @Column()
  createdBy!: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  // tcrs
}
