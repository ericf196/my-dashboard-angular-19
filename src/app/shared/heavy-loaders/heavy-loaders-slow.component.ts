import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-heavy-loaders-slow',
  imports: [NgClass],
  template: `
    <section [ngClass]="['w-full h-[600px]', cssClass]">
      <p >heavy-loaders-slow works!</p>
    </section>
  `,
})
export class HeavyLoadersSlowComponent {

  @Input({required: true}) cssClass!: string;

  constructor() {
    console.log("HeavyLoadersSlowComponent");

    const start = Date.now();
    while (Date.now() - start < 3000) {}

    console.log("HeavyLoadersSlowComponent finished");
  }
}
