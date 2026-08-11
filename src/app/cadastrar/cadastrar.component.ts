import { Component, OnInit } from '@angular/core';
import { User } from '../model/User';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.component.html',
  styleUrls: ['./cadastrar.component.css']
})
export class CadastrarComponent implements OnInit {

  user: User = new User
  confirmarSenha: string
  tipoUsuario:string
  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(){
    window.scroll(0,0)
  }
  confirmeSenha(event:any){
    this.confirmarSenha=event.target.value
  }
  tipoUser(event: any){
    this.tipoUsuario=event.target.value
  }
cadastra(){
  if(this.user.nome.length<3){
    alert('Preenchacha o campo nome  com menos 3 caracteres')
}
if(this.user.usuario.length<3){
  alert('preencha o campo senha com pelo menor 5 carateris')
}
this.user.tipo= this.tipoUsuario
if(this.user.senha.length<5){
  alert('preencha o campo senha com pelo menor 5 caracteres')
}
else if(this.user.senha !=this.confirmarSenha){
alert('as senha sao incopartiveis')  
}
else{
  this.authService.Cadastrar(this.user).subscribe((resp:User)=>{
    this.user=resp
    alert('USuario cadastrado com sucesso!')
  })
}
}
} 