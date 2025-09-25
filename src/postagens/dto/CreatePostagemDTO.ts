export class CreatePostagemDTO {  
  categoria: string;
  titulo: string;
  dataPublicacao: Date;
  conteudo: string;
  capa?: string; // opcional
  }