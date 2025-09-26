import { Component } from '@angular/core';
import { Input,Output,EventEmitter } from '@angular/core';
import { usertask } from './taskinfo';
@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  ta=usertask;
@Input() id: number = 0;
@Input()task?:string;
@Output()select =new EventEmitter<number>();
taskdata=usertask;
ont(id: number) {
  this.select.emit(id);
}
}
