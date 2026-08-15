import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../service/auth.service';
import { User } from '../model/User';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.component.html',
  styleUrls: ['./cadastrar.component.css']
})
export class CadastrarComponent implements OnInit {

  user: User = new User();

  confirmarSenha: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  cadastrar(): void {

    console.log('Botão cadastrar clicado');
    console.log('Usuário:', this.user);

    // Verifica se os campos obrigatórios foram preenchidos
    if (
      !this.user.nome ||
      !this.user.usuario ||
      !this.user.senha ||
      !this.user.tipo
    ) {
      alert('Preencha todos os campos obrigatórios.');
      return;
    }

    // Verifica se as senhas são iguais
    if (this.user.senha !== this.confirmarSenha) {
      alert('As senhas não são iguais.');
      return;
    }

    // Envia o usuário para o Spring Boot
    this.authService.cadastrar(this.user).subscribe({

      next: (resposta) => {

        console.log('Cadastro realizado com sucesso!');
        console.log('Resposta do servidor:', resposta);

        alert('Cadastro realizado com sucesso!');

        // Vai para a tela de login
        this.router.navigate(['/entrar']);
      },

      error: (erro) => {

        console.error('Erro ao cadastrar:', erro);

        if (erro.status === 400) {
          alert('Dados inválidos. Verifique os campos.');
        }
        else if (erro.status === 409) {
          alert('Esse usuário já existe.');
        }
        else if (erro.status === 500) {
          alert('Erro interno no servidor.');
        }
        else if (erro.status === 0) {
          alert('Não foi possível conectar ao servidor. Verifique se o Spring Boot está rodando na porta 8088.');
        }
        else {
          alert('Não foi possível realizar o cadastro.');
        }
      }

    });
  }
}