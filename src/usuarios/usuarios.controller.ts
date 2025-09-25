// src/usuarios/usuarios.controller.ts
import { Controller, Post, Get, Param, Patch, Delete, Body } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
//import { CreateUsuarioDto } from './dto/CreateUsuarioDTO';
import { CreateUsuarioDTO } from './dto/CreateUsuarioDTO';

@Controller('api/usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  findAll() {
    return this.usuariosService.findAll();
  }

  @Post('/usuario')
  create(@Body() dto: CreateUsuarioDTO) {
    return this.usuariosService.create(dto);
  }

  @Post('/login')
  login(@Body() body: { email: string; senha: string }) {
    return this.usuariosService.login(body.email, body.senha);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: { nome?: string; email?: string }
  ) {
    return this.usuariosService.update(Number(id), body.nome, body.email);
  }

  @Patch(':id/senha')
  updateSenha(
    @Param('id') id: string,
    @Body() body: { senha: string }
  ) {
    return this.usuariosService.updateSenha(Number(id), body.senha);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usuariosService.remove(Number(id));
  }
  
}
