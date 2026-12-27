import { Component, Input, OnInit } from '@angular/core';

@Component({
    selector: 'app-menu',
    templateUrl: './menu.component.html',
    styleUrls: ['./menu.component.scss'],
    standalone: false
})
export class MenuComponent implements OnInit {

  @Input() isSideBarCollapsed : boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

}
