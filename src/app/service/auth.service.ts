import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserLogin } from '../model/UserLogin'; // <- corrigi: USerLogin -> UserLogin
import { User } from '../model/User';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private http:HttpClient
  ) { }
  
  entrar(userLogin:UserLogin):Observable<UserLogin>{
    return this.http.post<UserLogin>('http://localhost:8080/usuario/logar', userLogin) // <- 3 correções aqui
  }
  
  Cadastrar(user:User):Observable<User>{
    return this.http.post<User>('http://localhost:8080/usuario/cadastrar',user) // <- 2 correções aqui
  }

  logado(){
    let ok:boolean=false
    if(environment.token != ''){
      ok=true
    }
    return ok
  }
}