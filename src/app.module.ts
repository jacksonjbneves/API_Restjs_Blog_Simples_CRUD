import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
//import { PessoasModule } from './pessoas/pessoas.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { PostagensModule } from './postagens/postagens.module';

/* @Module({
  imports: [PessoasModule],
  controllers: [AppController],
  providers: [AppService],
}) */

@Module({
  imports: [
    UsuariosModule,
    PostagensModule,
    AuthModule,
  ],  
  controllers: [AppController],
  providers: [AppService] 
})  

export class AppModule {}