import { Component,EventEmitter,Input,Output } from '@angular/core';
import { userdata } from './userinfo';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
@Input()id?:number;
@Input()image?:string;
@Input()name?:string;
@Output()select =new EventEmitter<number>();
ons(id?:number){
  this.select.emit(this.id);
}

}
