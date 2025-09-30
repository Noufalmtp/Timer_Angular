import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, interval, Subscription } from 'rxjs';


@Component({
  selector: 'app-timer',
  imports: [CommonModule],
  templateUrl: './timer.html',
  styleUrl: './timer.css'
})
export class Timer implements OnDestroy{

  private timer$ = interval(1000);
  private subscription?: Subscription;

  private secondSubject = new BehaviorSubject<number>(0);
  seconds$ = this.secondSubject.asObservable();

  isRunning = false;
  startEnabled = true;
  stopEnabled = false;
  resetEnabled = false;

  // start timer
  start():void{
    if(this.isRunning) return;
    this.isRunning = true;
    this.subscription =  this.timer$.subscribe(() => {
       this.secondSubject.next(this.secondSubject.value + 1);
    });
    this.startEnabled = false;
    this.stopEnabled = true;
    this.resetEnabled = true;
  }

  // stop timer
  stop():void{
    this.clearTimer();    
    this.startEnabled = true;
    this.stopEnabled = false;
    this.resetEnabled = true;
  }

  // reset timer
  reset():void{
    this.clearTimer();
    this.secondSubject.next(0);   
    this.startEnabled = true;
    this.stopEnabled = false;
    this.resetEnabled = false;
  }

  togglePauseResume(): void{
    this.isRunning ? this.stop() : this.start();
  }

  private clearTimer(): void{
    this.subscription?.unsubscribe();
    this.subscription = undefined;
    this.isRunning = false;
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }
}