// src/database/schema.ts
import { mysqlTable, int, varchar, date, text, boolean } from 'drizzle-orm/mysql-core';

export const usuarios = mysqlTable('usuario', {
  id: int('id').primaryKey().autoincrement(),
  nome: varchar('nome', { length: 100 }).notNull(),
  senha: varchar('senha', { length: 255 }).notNull(),
  email: varchar('email', { length: 150 }).notNull().unique(),
});


export const postagem = mysqlTable('postagem', {
  id: int('id').primaryKey().autoincrement(),
  lixeira: boolean('lixeira').notNull().default(false),
  categoria: varchar('categoria', { length: 100 }).notNull(),
  titulo: varchar('titulo', { length: 200 }).notNull(),
  dataPublicacao: date('data_publicacao').notNull(),
  conteudo: text('conteudo').notNull(),
  capa: varchar('capa', { length: 255 }),
});