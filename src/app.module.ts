import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Produto } from './produto/entities/produto.entity';
import { ProdutoModule } from './produto/produto.module';
//import { TemaModule } from './tema/tema.module';
//import { Tema } from './tema/entities/tema.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [Produto], //Tema
      synchronize: process.env.SYNC_DB === 'true',
    }),
    ProdutoModule,
    //TemaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
