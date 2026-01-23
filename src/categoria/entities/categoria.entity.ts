import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';
import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'tb_categorias' })
export class Categoria {

  @PrimaryGeneratedColumn()
  @ApiProperty()
  id: number;

  @IsNotEmpty()
  @Column()
  @ApiProperty({ example: 'Medicamentos' })
  nome: string;

  @IsNotEmpty()
  @Column()
  @ApiProperty({ example: 'Genéricos' })
  categoria: string;

  @IsNotEmpty()
  @Column()
  @ApiProperty({ example: 'Utilizado para alívio de dores intensas' })
  descricao: string;

  @IsNotEmpty()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Column('decimal', { precision: 10, scale: 2 })
  @ApiProperty({ example: 25.50 })
  preco: number;

  @IsNotEmpty()
  @Column()
  @ApiProperty({ example: 'Medley' })
  marca: string;

  @UpdateDateColumn()
  data: Date;
}
