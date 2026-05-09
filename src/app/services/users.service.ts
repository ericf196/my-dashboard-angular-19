import { computed, inject, Injectable, signal } from '@angular/core';
import { User, UserResponse, UsersResponse } from '../interfaces/req-response';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { delay, map, tap } from 'rxjs';

interface State {
  users: User[];
  loading: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private http = inject(HttpClient);

  #state = signal<State>({
    users: [],
    loading: true,
  });

  public users = computed(() => this.#state().users);
  public loading = computed(() => this.#state().loading);


  constructor() {
    console.log('Cargando data');
    this.http.get<UsersResponse>('https://reqres.in/api/users', {
      headers: new HttpHeaders({
        'x-api-key': 'reqres_a9cd96bab795474db8b147e0e7105ff5'
      })
    })
      .pipe(
        delay(4000),
        tap((response) => {
          console.log("pipe tab", response);
        })
      )
      .subscribe((response) => {
        //console.log(response);
        this.#state.set({
          users: response.data,
          loading: false,
        });
      });
  }

  getUserById(id: string) {
    return this.http.get<UserResponse>(`https://reqres.in/api/users/${id}`, {
      headers: new HttpHeaders({
        'x-api-key': 'reqres_a9cd96bab795474db8b147e0e7105ff5'
      })
    })
      .pipe(
        delay(4000),
        tap((response) => {
          console.log("pipe tab", response);
        }),
        map((response) => response.data)
      )
  }
}
