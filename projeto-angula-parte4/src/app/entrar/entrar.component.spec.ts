import { Component, OnInit } from '@angular/core';
import { UserLogin } from '../model/UserLogin';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-entrar',
  templateUrl: './entrar.component.html',
  styleUrls: ['./entrar.component.css']
})
export class EntrarComponent implements OnInit {

  userLogin: UserLogin = new UserLogin();

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    window.scroll(0, 0);
  }

  entrar(): void {

    this.auth.entrar(this.userLogin).subscribe({

      next: (resp: UserLogin) => {

        this.userLogin = resp;

        environment.token = this.userLogin.token;
        environment.nome = this.userLogin.nome;
        environment.foto = this.userLogin.foto;
        environment.id = this.userLogin.id;

        alert('Login realizado com sucesso!');

        this.router.navigate(['/inicio']);
      },

      error: (erro) => {

        console.error('ERRO NO LOGIN:', erro);

        if (erro.status === 401 || erro.status === 500) {
          alert('Usuário ou senha estão incorretos!');
        } else {
          alert('Não foi possível realizar o login.');
        }
      }
    });
  }
}