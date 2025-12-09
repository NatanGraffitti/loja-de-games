import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  UpdateDateColumn,
} from 'typeorm';
import { IsNotEmpty } from 'class-validator';

@Entity({ name: 'tb_produtos' })
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({ type: 'varchar', length: 100, nullable: false })
  nome: string;

  @IsNotEmpty()
  @Column({ type: 'varchar', length: 300, nullable: false })
  descricao: string;

  @IsNotEmpty()
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  preco: number;

  @IsNotEmpty()
  @Column({ type: 'int', default: 0 })
  quantEstoque: number;

  @IsNotEmpty()
  @Column({ type: 'varchar', length: 50 })
  categoria: string;

  @UpdateDateColumn({ type: 'timestamp' })
  atualizadoEm: Date;
}
