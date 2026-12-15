import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface User {
  id: number;
  name: string;
  email: string;
  
}

@Component({
  selector: 'app-perfil',
  imports: [RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})



export class Perfil {
  userMap = new Map<number, User>([ // map que 
    [1,{id: 1, name: 'Anna', email: 'anna@example.com'}],
    [2,{id: 2, name: 'Bob', email: 'bob@example.com'}]
  ]);

  // convertim el map en una array per poder iterar amb @for 
  usersArray = Array.from(this.userMap.values());

}


