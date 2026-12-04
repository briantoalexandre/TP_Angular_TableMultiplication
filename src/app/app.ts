import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './component/header/header';
import { Footer } from './component/footer/footer'; 

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('table-mult-app');

  ngOnInit() {
    let titleElement = document.getElementById('title');
    setInterval(() => {
      titleElement!.style = "color: hsl(" + Math.random() * 360 + ", 100%, 50%)";
    }, 1000);
  }

}

