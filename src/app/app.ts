import { Component, signal } from '@angular/core';

import { MatToolbarModule }
from '@angular/material/toolbar';

import { MatButtonModule }
from '@angular/material/button';

import { MainLayout }
from './layout/main-layout/main-layout';

@Component({
  selector: 'app-root',

  standalone: true,

  imports: [
    MatToolbarModule,
    MatButtonModule,
    MainLayout
  ],

  templateUrl: './app.html',

  styleUrls: ['./app.scss']
})
export class App {

  protected readonly title =
    signal('geo-store-front');
}