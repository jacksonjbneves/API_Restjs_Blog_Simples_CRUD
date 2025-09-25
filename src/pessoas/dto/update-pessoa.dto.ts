import { PartialType } from '@nestjs/mapped-types';
import { CreatePessoaDto } from './create-pessoa.dto';

//export class UpdatePessoaDto extends PartialType(CreatePessoaDto) {}
export class UpdatePessoaDto {
  nome?: string;
  idade?: number;
  email?: string;
}
