import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Experience } from "./experience/experience";
import { Header } from "./header/header";
import { Skills } from "./skills/skills";
import { Profile } from './profile/profile';
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Experience, Header, Profile , Skills, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('activity');
}
