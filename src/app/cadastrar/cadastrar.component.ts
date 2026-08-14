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

    user: User = new User(); // <- adiciona ()
    confirmarSenha: string = ''; // <- inicia vazio
    tipoUsuario: string = ''; // <- inicia vazio

    constructor(
      private authService: AuthService,
      private router: Router
    ) { }

    ngOnInit(): void {
      window.scroll(0,0)
    }

    // PODE APAGAR ESSA FUNÇÃO INTEIRA - não usa mais
    // confirmSenha(event:any){
    //   this.confirmarSenha=event.target.value
    // }

    tipoUser(event:any){
      this.tipoUsuario=event.target.value
    }

    cadastrar(){
    this.user.tipo = this.tipoUsuario;

    if(this.user.nome.length < 3){
      alert('Preencha o campo nome com pelo menos 3 caracteres');
      return;
    }
    if(this.user.usuario.length < 3){
      alert('Preencha o campo usuario com pelo menos 3 caracteres');
      return;
    }
    if(this.user.senha.length < 5){
      alert('Preencha o campo senha com pelo menos 5 caracteres');
      return;
    }
    if(this.user.senha != this.confirmarSenha){
      alert('As senhas são incompativeis');
      return;
    }
    
    console.log('Dados que vou enviar:', this.user); // <- ADICIONA ISSO

    this.authService.Cadastrar(this.user).subscribe({
      next: (resp: User) => {
        this.user = resp;
        alert('Usuario cadastrado com sucesso!');
        this.router.navigate(['/entrar']);
      },
      error: (erro) => {
        console.error('ERRO DO BACKEND:', erro); // <- ADICIONA ISSO
        alert('Erro ao cadastrar: ' + erro.error.message); // <- mostra o erro do java/spring
      }
    })
  
    }
  }