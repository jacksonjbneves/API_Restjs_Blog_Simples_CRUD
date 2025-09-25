// src/app.module.ts
import { Module } from '@nestjs/common';
import { UsuariosService } from '../usuarios/usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { DrizzleProvider } from '../database/drizzle.provider';

@Module({
  controllers: [UsuariosController],
  providers: [DrizzleProvider, UsuariosService],
  exports: [UsuariosService],
})
export class UsuariosModule {}
