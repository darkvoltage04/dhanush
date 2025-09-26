import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from "./user/user.component";
import { userdata } from './user/userinfo';
import{usertask} from './task/taskinfo'
import { TaskComponent } from './task/task.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, UserComponent,TaskComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'dark';
  user = userdata;
  ta=usertask
  a=0;
  onselectuser(id: number) {
    this.a = id;
  }

  TaskSelect(id: number) {
    this.a = id;
  }

  }

