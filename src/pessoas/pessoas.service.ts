import { Injectable, NotFoundException  } from '@nestjs/common';
import { Pessoa } from './entities/pessoa.entity';
import { CreatePessoaDto } from './dto/create-pessoa.dto';
import { UpdatePessoaDto } from './dto/update-pessoa.dto';

@Injectable()
export class PessoasService {

  private pessoas: Pessoa[] = [
                               { id: 1, nome: 'Jackson', idade: 33, email: 'jk@email.com' },
                               { id: 2, nome: 'Maria', idade: 25, email: 'maria@email.com' }
                              ];
  private idCounter = 3; //fazer um metodo de somas de quantos ja existem, um sum() no SQL

  /* create(createPessoaDto: CreatePessoaDto) {
    return 'This action adds a new pessoa';
  } */

  create(createPessoaDto: CreatePessoaDto): Pessoa {
    const pessoa: Pessoa = {
      id: this.idCounter++,
      ...createPessoaDto,
    };
    this.pessoas.push(pessoa);
    return pessoa;
  }

  findAll() {
    //return `This action returns all pessoas`;
    return this.pessoas;
  }

  /* findOne(id: number) {
    return `This action returns a #${id} pessoa`;
  }

  update(id: number, updatePessoaDto: UpdatePessoaDto) {
    return `This action updates a #${id} pessoa`;
  }

  remove(id: number) {
    return `This action removes a #${id} pessoa`;
  } */

  findOne(id: number): Pessoa {
    const pessoa = this.pessoas.find(p => p.id === id);
    if (!pessoa) throw new NotFoundException('Pessoa não encontrada');
    return pessoa;
  }

  update(id: number, updatePessoaDto: UpdatePessoaDto): Pessoa {
    const pessoa = this.findOne(id);
    Object.assign(pessoa, updatePessoaDto);
    return pessoa;
  }

  remove(id: number): void {
    const index = this.pessoas.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException('Pessoa não encontrada');
    this.pessoas.splice(index, 1);
  }
}
