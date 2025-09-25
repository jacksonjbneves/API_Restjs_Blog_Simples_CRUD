// src/usuarios/usuarios.controller.ts
import { Controller, Post, Get, Param, Patch, Delete, Body } from '@nestjs/common';
import { PostagemService } from './postagens.service';
//import { CreateUsuarioDto } from './dto/CreateUsuarioDTO';
import { CreatePostagemDTO } from './dto/CreatePostagemDTO';

@Controller('api/postagem')
export class PostagemController {
  constructor(private readonly postagemService: PostagemService) {}

  @Get('/lista-postagem')
  findAll() {
    return this.postagemService.findAll();
  }

  @Post('/criar-postagem')
  create(@Body() dto: CreatePostagemDTO) {
    return this.postagemService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: { lixeira?: boolean, categoria?: string, titulo?: string; conteudo?: string, capa?: string }
  ) {
    return this.postagemService.update(Number(id), body.lixeira, body.categoria, body.titulo, body.conteudo, body.capa);
  }
  
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postagemService.remove(Number(id));
  }
  
}
