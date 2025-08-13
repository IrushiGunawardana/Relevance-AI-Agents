import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="topbar">
      <h1>Relevance AI Chat</h1>
      <nav>
        <a routerLink="/chat">Chat Page</a>
      </nav>
    </header>
    <main class="content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    :host { display: block; height: 100vh; }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #e5e7eb;
    }
    .content { height: calc(100vh - 56px); }
    nav a { text-decoration: none; margin-left: 1rem; }
  `]
})
export class AppComponent {}
