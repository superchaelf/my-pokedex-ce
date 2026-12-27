import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    standalone: false
})
export class HomeComponent implements OnInit {

  isSideBarCollapsed: boolean = true;

  constructor() { }

  ngOnInit(): void {
  }

  getSideBardEvent($event: boolean) {
    this.isSideBarCollapsed = $event;
  }

}
