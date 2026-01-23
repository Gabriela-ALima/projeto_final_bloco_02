import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriaModule } from './categoria/categoria.module';
import { Categoria } from "./categoria/entities/categoria.entity"
import { AppController } from './app.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot(
      process.env.DATABASE_URL 
        ? {
            // Configuração para o RENDER (Postgres)
            type: 'postgres',
            url: process.env.DATABASE_URL,
            entities: [Categoria],
            synchronize: true,
            ssl: { rejectUnauthorized: false },
          }
        : {
            // Sua configuração LOCAL (MySQL)
            type: 'mysql',
            host: 'localhost',
            port: 3307,
            username: 'farmacia',
            password: 'admin',
            database: 'db_farmacia',
            entities: [Categoria],
            synchronize: true,
          }
    ),
    CategoriaModule,
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}