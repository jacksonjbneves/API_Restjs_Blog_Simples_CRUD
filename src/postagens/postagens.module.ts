// src/app.module.ts
import { Module } from '@nestjs/common';
import { PostagemService } from '../postagens/postagens.service';
import { PostagemController } from './postagens.controller';
import { DrizzleProvider } from '../database/drizzle.provider';

@Module({
  controllers: [PostagemController],
  providers: [DrizzleProvider, PostagemService],
  exports: [PostagemService],
})
export class PostagensModule {}
