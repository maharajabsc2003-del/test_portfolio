import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  lines = [
    { prompt: '$ whoami', output: 'Maharaja M — MERN Stack Developer' },
    { prompt: '$ cat stack.json', output: 'MongoDB · Express.js · React.js · Node.js' },
    { prompt: '$ status --current', output: 'Building full-stack apps, one commit at a time' }
  ];

  displayedLines: { prompt: string; output: string; typedPrompt: string; typedOutput: string; done: boolean }[] = [];
  private timers: ReturnType<typeof setTimeout>[] = [];

  ngOnInit(): void {
    this.displayedLines = this.lines.map((l) => ({ ...l, typedPrompt: '', typedOutput: '', done: false }));
    this.typeLine(0);
  }

  ngOnDestroy(): void {
    this.timers.forEach((t) => clearTimeout(t));
  }

  private typeLine(index: number, charIndex = 0, phase: 'prompt' | 'output' = 'prompt') {
    if (index >= this.displayedLines.length) return;
    const line = this.displayedLines[index];
    const source = phase === 'prompt' ? line.prompt : line.output;

    if (charIndex <= source.length) {
      if (phase === 'prompt') {
        line.typedPrompt = source.slice(0, charIndex);
      } else {
        line.typedOutput = source.slice(0, charIndex);
      }
      const t = setTimeout(() => this.typeLine(index, charIndex + 1, phase), phase === 'prompt' ? 38 : 16);
      this.timers.push(t);
    } else if (phase === 'prompt') {
      const t = setTimeout(() => this.typeLine(index, 0, 'output'), 220);
      this.timers.push(t);
    } else {
      line.done = true;
      const t = setTimeout(() => this.typeLine(index + 1), 380);
      this.timers.push(t);
    }
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
