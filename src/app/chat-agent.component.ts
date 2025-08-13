import { Component } from '@angular/core';

@Component({
  selector: 'app-chat-agent',
  standalone: true,
  template: `
    <div class="chat-container">
      <iframe
        src="https://app.relevanceai.com/agents/f1db6c/295ede98-7e90-43db-abe6-2f273cc69f14/3d5fb007-283c-459d-b4c0-bd8d5fcdfb29/share?hide_tool_steps=false&hide_file_uploads=false&hide_conversation_list=false&bubble_style=icon&primary_color=%2361ffd0&bubble_icon=pd%2Fchat&input_placeholder_text=Type+your+message...&hide_logo=false&hide_description=false"
        width="100%"
        height="100%"
        frameborder="0"
        allow="microphone"
      ></iframe>
    </div>
  `,
  styles: [`
    .chat-container {
      width: 100%;
      height: 100%;
    }
    iframe { border: 0; }
  `]
})
export class ChatAgentComponent {}
