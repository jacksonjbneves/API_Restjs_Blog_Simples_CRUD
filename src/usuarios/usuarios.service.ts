// src/usuarios/usuarios.service.ts
import { Injectable } from '@nestjs/common';
import { DrizzleProvider } from '../database/drizzle.provider';
import { CreateUsuarioDTO } from './dto/CreateUsuarioDTO';
import { usuarios } from '../database/schema';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { and, eq } from 'drizzle-orm';

@Injectable()
export class UsuariosService {
  constructor(private readonly drizzle: DrizzleProvider) {}

  async findAll() {
    const db = this.drizzle.getDb();
    const result = await db.select().from(usuarios);
    return result;
  }

  async login(email: string, senha: string) {
    const db = this.drizzle.getDb();
  
    // procura usuário pelo email
    const result = await db.select().from(usuarios).where(eq(usuarios.email, email));
    const user = result[0];
  
    if (!user) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }
  
    // compara senha enviada com hash no banco
    const senhaValida = await bcrypt.compare(senha, user.senha);
    if (!senhaValida) {
      throw new UnauthorizedException('E-mail ou senha inválidos');
    }
  
    // retorno básico (pode depois gerar JWT aqui)
    /* return {
      message: 'Login realizado com sucesso',
      usuario: {
        id: user.id,
        nome: user.nome,
        email: user.email,
      },
    } */
    return true;
  }

  async findByEmail(email: string) {
    const db = this.drizzle.getDb();
    const result = await db.select().from(usuarios).where(eq(usuarios.email, email));
    return result[0] || null;
  }

  async create(dto: CreateUsuarioDTO) {
    const hash = await bcrypt.hash(dto.senha, 10);
    const db = this.drizzle.getDb();

    await db.insert(usuarios).values({
      nome: dto.nome,
      email: dto.email,
      senha: hash,
    });

    return { message: 'Usuário criado com sucesso' };
  }

  async update(id: number, nome?: string, email?: string) {
    const db = this.drizzle.getDb();
  
    const updateData: any = {};
    if (nome) updateData.nome = nome;
    if (email) updateData.email = email;
  
    await db.update(usuarios).set(updateData).where(eq(usuarios.id, id));
  
    return { message: 'Usuário atualizado com sucesso' };
  }

  async updateSenha(id: number, senha: string) {
    const db = this.drizzle.getDb();
    const hash = await bcrypt.hash(senha, 10);
  
    await db.update(usuarios).set({ senha: hash }).where(eq(usuarios.id, id));
  
    return { message: 'Senha atualizada com sucesso' };
  }

  async remove(id: number) {
    const db = this.drizzle.getDb();
    await db.delete(usuarios).where(eq(usuarios.id, id));
    return { message: 'Usuário removido com sucesso' };
  }

}
