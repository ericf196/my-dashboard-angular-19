import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleComponent } from '@shared/title/title.component';
import { UsersService } from '@userService/users.service';

@Component({
  selector: 'app-users',
  imports: [TitleComponent, RouterLink],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export default class UsersComponent {

  public usersService = inject(UsersService);


}
