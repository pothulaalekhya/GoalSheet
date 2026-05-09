import { HttpClient } from '@angular/common/http';
import { Component, HostListener, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { AuthService, UserData } from './services/auth.service';

interface ProfileMenuItem {
  label: string;
  action: 'profile' | 'logout';
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'GoalSheet';
  showNavbar = false;
  profileMenuOpen = false;
  user: UserData | null = null;
  profileMenuItems: ProfileMenuItem[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.showNavbar = event.urlAfterRedirects !== '/';
        this.profileMenuOpen = false;
        this.user = this.authService.getUser();
      }
    });
  }

  ngOnInit(): void {
    this.user = this.authService.getUser();
    this.loadProfileMenu();
  }

  private loadProfileMenu(): void {
    this.http.get<ProfileMenuItem[]>('assets/profile-menu.json').subscribe({
      next: items => {
        this.profileMenuItems = items;
      },
      error: () => {
        this.profileMenuItems = [
          { label: 'Profile Details', action: 'profile' },
          { label: 'Log Out', action: 'logout' }
        ];
      }
    });
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.profileMenuOpen = false;
  }

  toggleProfileMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.profileMenuOpen = !this.profileMenuOpen;
  }

  handleProfileAction(item: ProfileMenuItem, event: MouseEvent): void {
    event.stopPropagation();
    this.profileMenuOpen = false;

    if (item.action === 'profile') {
      this.router.navigate(['/profile']);
    }

    if (item.action === 'logout') {
      this.authService.clearUser();
      this.router.navigate(['/']);
    }
  }
}
