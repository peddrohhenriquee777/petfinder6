import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  senha = '';
  mensagem = '';

  constructor(private router: Router) {}

  entrar(): void {
    if (!this.email.trim() || !this.senha.trim()) {
      this.mensagem = 'Preencha e-mail e senha.';
      return;
    }

    localStorage.setItem('petfinder_usuario', this.email);
    this.router.navigate(['/']);
  }
}