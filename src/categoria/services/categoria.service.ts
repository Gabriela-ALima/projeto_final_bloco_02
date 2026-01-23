import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categoria } from "../entities/categoria.entity";
import { ILike, Repository } from "typeorm";
import { DeleteResult } from "typeorm/browser";

@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ) {}

    async findAll(): Promise<Categoria[]> {
        return await this.categoriaRepository.find();
    }

    async findById(id: number):Promise<Categoria> {
        const categoria = await this.categoriaRepository.findOne({
            where: {
                id
            }
        });

        if(!categoria){
            throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);
        }
        return categoria;
    }

    async findAllByNome(nome:string): Promise<Categoria[]>{
        return await this.categoriaRepository.find({
            where:{
                nome: ILike(`%${nome}%`)
            }
        })
    }

    async create(categoria:Categoria): Promise<Categoria> {
        return await this.categoriaRepository.save(categoria);
    }

    async update(id: number, categoria: Categoria): Promise<Categoria> {
        const categoriaExistente = await this.findById(id);

        categoriaExistente.nome = categoria.nome;
        categoriaExistente.descricao = categoria.descricao;

        return await this.categoriaRepository.save(categoriaExistente);
    }


    async delete(id: number): Promise<DeleteResult>{
        await this.findById(id)

        return await this.categoriaRepository.delete(id);
    }
}