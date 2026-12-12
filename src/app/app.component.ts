import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { HeroComponent } from './sections/hero/hero.component';
import { AboutComponent } from './sections/about/about.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { ContactComponent } from './sections/contact/contact.component';
import { StatsComponent } from './sections/stats/stats.component';
import { CreativeWorkComponent } from './sections/creative-work/creative-work.component';
import { EducationComponent } from './sections/education/education.component';


@Component({
  selector: 'app-root',
  imports: [CreativeWorkComponent, HeroComponent, StatsComponent, AboutComponent, SkillsComponent, ExperienceComponent, EducationComponent, ProjectsComponent, ContactComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  title = 'ramkumar-portfolio-app';
  showNavigation = false;

  @ViewChild('aboutSection', { read: ElementRef })
  private aboutSection?: ElementRef<HTMLElement>;

  private aboutObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    const aboutElement = this.aboutSection?.nativeElement;

    if (!aboutElement || typeof IntersectionObserver === 'undefined') {
      this.showNavigation = true;
      return;
    }

    this.aboutObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        this.showNavigation = true;
      } else if (entry.boundingClientRect.top > 0) {
        this.showNavigation = false;
      }
    }, { threshold: 0.01 });

    this.aboutObserver.observe(aboutElement);
  }

  ngOnDestroy(): void {
    this.aboutObserver?.disconnect();
  }
}
