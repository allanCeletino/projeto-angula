import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { USerLogin } from '../model/UserLogin';
import { User } from '../model/User';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private http:HttpClient
  ) { }
  entrar(userLogin:USerLogin):Observable<USerLogin>{
    return this.http.post<USerLogin>('htp://localhost:8080/usuario/logar', userLogin)
  }
  Cadastrar(user:User):Observable<User>{
  return this.http.post<User>('http://localhost:0808/usuario/cadastrar',user)
}
}

