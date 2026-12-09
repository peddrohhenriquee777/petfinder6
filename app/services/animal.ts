
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Animal {

  private apiUrl = 'http://localhost:3000/api/animals';

  constructor(private http: HttpClient) {}

  listarAnimais() {
    return this.http.get(this.apiUrl);
  }

  buscarAnimal(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  cadastrarAnimal(dados: any) {
    return this.http.post(this.apiUrl, dados);
  }
}
