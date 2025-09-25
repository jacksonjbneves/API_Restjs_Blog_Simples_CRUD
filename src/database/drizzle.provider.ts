// src/database/drizzle.provider.ts
import { Injectable } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

@Injectable()
export class DrizzleProvider {
  private db;

  async onModuleInit() {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'bd_apinest',
    });

    this.db = drizzle(connection);
  }

  getDb() {
    return this.db;
  }
}
