import { Routes } from '@angular/router';
import { ChatAgentComponent } from './chat-agent.component';

export const routes: Routes = [
  { path: '', redirectTo: 'chat', pathMatch: 'full' },
  { path: 'chat', component: ChatAgentComponent },
];
