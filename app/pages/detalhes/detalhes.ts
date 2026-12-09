
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Animal } from '../../services/animal';

@Component({
  selector: 'app-detalhes',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalhes.html',
  styleUrl: './detalhes.css',
})
export class Detalhes implements OnInit {

  animal: any = null;
  carregando = true;
  erro = '';

  constructor(
    private route: ActivatedRoute,
    private animalService: Animal
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.animalService.buscarAnimal(id).subscribe({
      next: (dados: any) => {
        this.animal = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar animal:', erro);
        this.erro = 'Não foi possível encontrar esse animal.';
        this.carregando = false;
      }
    });
  }
}
