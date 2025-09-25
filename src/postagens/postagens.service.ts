// src/usuarios/usuarios.service.ts
import { Injectable } from '@nestjs/common';
import { DrizzleProvider } from '../database/drizzle.provider';
import { CreatePostagemDTO } from './dto/CreatePostagemDTO';
import { postagem } from '../database/schema';
import * as bcrypt from 'bcrypt';
import { and, eq } from 'drizzle-orm';

@Injectable()
export class PostagemService {
  constructor(private readonly drizzle: DrizzleProvider) {}

  async findAll() {
    const db = this.drizzle.getDb();
    const result = await db.select().from(postagem);
    return result;
  }

  /* async findByEmail(email: string) {
    const db = this.drizzle.getDb();
    const result = await db.select().from(postagem).where(eq(postagem.email, email));
    return result[0] || null;
  } */

  async create(dto: CreatePostagemDTO) {    
    const db = this.drizzle.getDb();

    await db.insert(postagem).values({      
      categoria: dto.categoria,
      titulo: dto.titulo,
      dataPublicacao: dto.dataPublicacao,
      conteudo: dto.conteudo,
      capa: dto.capa ?? null,
    });

    return { message: 'Postagem criada com sucesso' };
  }

  async update(id: number, lixeira?: boolean, categoria?: string, titulo?: string, conteudo?: string, capa?: string) {
    const db = this.drizzle.getDb();
  
    const updateData: any = {};
    if (lixeira) updateData.lixeira = lixeira;
    if (categoria) updateData.categoria = categoria;
    if (titulo) updateData.titulo = titulo;
    if (conteudo) updateData.conteudo = conteudo;
    if (capa) updateData.capa = capa;
      
    await db.update(postagem).set(updateData).where(eq(postagem.id, id));
  
    return { message: 'Postagem atualizada com sucesso' };
  }

  async updateSenha(id: number, senha: string) {
    const db = this.drizzle.getDb();
    const hash = await bcrypt.hash(senha, 10);
  
    await db.update(postagem).set({ senha: hash }).where(eq(postagem.id, id));
  
    return { message: 'Senha atualizada com sucesso' };
  }

  async lixeira(id: number, lixeira: boolean) {
    const db = this.drizzle.getDb();
    await db.delete(postagem).set({ lixeira:true }).where(eq(postagem.id, id));
    return { message: 'Postagem removido com sucesso' };
  }

  async remove(id: number) {
    const db = this.drizzle.getDb();
    await db.delete(postagem).where(eq(postagem.id, id));
    return { message: 'Postagem removido com sucesso' };
  }

}
