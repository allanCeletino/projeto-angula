import { Component, OnInit } from '@angular/core';
import { UserLogin } from '../model/UserLogin'; // <- U e L maiusculo
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-entrar',
  templateUrl: './entrar.component.html',
  styleUrls: ['./entrar.component.css']
})
export class EntrarComponent implements OnInit {

  userLogin: UserLogin = new UserLogin() // <- aqui tbm
  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit(){
    window.scroll(0,0)
  }
  
  entrar(){
    this.auth.entrar(this.userLogin).subscribe({ // <- nova sintaxe
      next: (resp: UserLogin) => {
        this.userLogin = resp

        environment.token  = this.userLogin.token
        environment.nome = this.userLogin.nome
        environment.foto = this.userLogin.foto
        environment.id = this.userLogin.id
        this.router.navigate(['/inicio'])

        alert('Login realizado com sucesso!')
        this.router.navigate(['/inicio']) // <- manda pra home depois de logar
      },
      error: (erro) => {
        if(erro.status == 401 || erro.status == 500){
          alert('Usuario ou senha estao incorretos!!!!')
        }
      }
    })
  }
}