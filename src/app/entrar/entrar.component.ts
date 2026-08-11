import { Component, OnInit } from '@angular/core';
import { USerLogin } from '../model/UserLogin';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-entrar',
  templateUrl: './entrar.component.html',
  styleUrls: ['./entrar.component.css']
})
export class EntrarComponent implements OnInit {

  userLogin: USerLogin = new USerLogin()
  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  ngOnInit(){
    window.scroll(0,0)
  }
  entrar(){
    this.auth.entrar(this.userLogin).subscribe((resp: USerLogin)=>{
      this.userLogin=resp

      environment.foto = this.userLogin.foto
      environment.id = this.userLogin.id
      environment.nome = this.userLogin.nome
      environment.token  = this.userLogin.token

    }, erro=>{
      if(erro.status==500){
        alert('Usuario ou senha estao incorretos!!!!')
      }
    })
  }


}
