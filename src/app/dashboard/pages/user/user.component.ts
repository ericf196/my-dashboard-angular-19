import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TitleComponent } from '@shared/title/title.component';
import { User } from '../../../interfaces/req-response';
import { switchMap } from 'rxjs';
import { UsersService } from '@userService/users.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user',
  imports: [TitleComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export default class UserComponent {

  private route = inject(ActivatedRoute);
  private usersService = inject(UsersService);
  public titleLabel = computed(() => `Informacion del usuario ${this.user()?.first_name} ${this.user()?.last_name}`);

  //public user = signal<User | undefined>(undefined);
  public user = toSignal(
    this.route.params.pipe(switchMap(({ id }) => this.usersService.getUserById(id))
    )
  );
}
