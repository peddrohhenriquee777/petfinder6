
import { RouterLink } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Animal } from '../../services/animal';

@Component({
  selector: 'app-encontrar',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './encontrar.html',
  styleUrl: './encontrar.css',
})
export class Encontrar implements OnInit {

  animais: any[] = [];
  carregando = true;
  erro = '';

  termoBusca = '';
  filtroEspecie = '';
  filtroStatus = '';

  constructor(private animalService: Animal) {}

  ngOnInit() {
    this.animalService.listarAnimais().subscribe({
      next: (dados: any) => {
        this.animais = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar animais:', erro);
        this.erro = 'Não foi possível carregar os animais.';
        this.carregando = false;
      }
    });
  }

  get animaisFiltrados() {
    return this.animais.filter((animal) => {
      const busca = this.termoBusca.toLowerCase().trim();

      const correspondeBusca =
        !busca ||
        animal.nome?.toLowerCase().includes(busca) ||
        animal.especie?.toLowerCase().includes(busca) ||
        animal.cidade?.toLowerCase().includes(busca);

      const correspondeEspecie =
        !this.filtroEspecie ||
        animal.especie?.toLowerCase() === this.filtroEspecie.toLowerCase();

      const correspondeStatus =
        !this.filtroStatus ||
        animal.status?.toLowerCase() === this.filtroStatus.toLowerCase();

      return correspondeBusca && correspondeEspecie && correspondeStatus;
    });
  }
}
