
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Animal } from '../../services/animal';

@Component({
  selector: 'app-cadastrar',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css',
})
export class Cadastrar {

  enviando = false;
  sucesso = '';
  erro = '';

  animal = {
    nome: '',
    especie: '',
    sexo: '',
    raca: '',
    status: '',
    descricao: '',
    cidade: '',
    estado: '',
    contato: '',
    imagem: ''
  };

  constructor(private animalService: Animal) {}

  cadastrarAnimal() {

    if (this.enviando) {
      return;
    }

    this.enviando = true;
    this.sucesso = '';
    this.erro = '';


    this.animalService.cadastrarAnimal(this.animal).subscribe({
      next: (resposta) => {
        console.log('Animal cadastrado:', resposta);
        this.sucesso = 'Animal cadastrado com sucesso! Obrigado por ajudar. Você já pode encontrá-lo na lista de animais.';
        this.animal = { nome: '', especie: '', sexo: '', raca: '', status: '', descricao: '', cidade: '', estado: '', contato: '', imagem: '' };
        this.enviando = false;
      },
      error: (erro) => {
        console.error('Erro ao cadastrar:', erro);
        this.erro = 'Não foi possível cadastrar. Verifique se a API está funcionando e tente novamente.';
        this.enviando = false;
      }
    });
  }
}
