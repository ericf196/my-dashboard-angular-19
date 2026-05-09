import { Component } from '@angular/core';
import { routes } from '../../app.routes';
import { Route, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidemenu',
  imports: [RouterLink],
  templateUrl: './sidemenu.component.html',
  styleUrl: './sidemenu.component.css',
})
export class SidemenuComponent {

  public menuItems: Route[] = routes.map((route) => route.children ?? [])
    .flat()
    .filter((route) => route && route.path)
    .filter((route) => route.path !== '**')
    .filter((route) => !route.path?.includes(':'));

  constructor() {
    /*const dashboardRoutes = routes.map((route) => route.children ?? [])
      .flat()
      .filter((route) => route && route.path)
      .filter((route) => route.path !== '**')
      .filter((route) => !route.path?.includes(':'));

    console.log(dashboardRoutes);*/
  }

}
