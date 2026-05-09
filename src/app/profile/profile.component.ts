import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, UserData } from '../services/auth.service';

interface ProfileData {
  name: string;
  emailDomain: string;
  location: string;
  phone: string;
  jobTitle: string;
  department: string;
  about: string;
  avatarColor: string;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  user: UserData | null = null;
  profileData: ProfileData | null = null;
  profileFields: { label: string; value: string }[] = [];
  selectedTab: string = 'personal';
  tabs: { key: string; label: string }[] = [
    { key: 'personal', label: 'Personal Info' },
    { key: 'account', label: 'Account Settings' }
  ];

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getUser();

    if (!this.user) {
      this.router.navigate(['/']);
      return;
    }

    this.loadProfileData();
  }

  private loadProfileData(): void {
    this.http.get<ProfileData>('assets/profile-data.json').subscribe({
      next: data => {
        this.profileData = data;
        this.buildProfileFields();
      },
      error: () => {
        this.profileData = {
          name: 'Unknown User',
          emailDomain: 'goalsheet.app',
          location: 'Unknown location',
          phone: '+91 00000 00000',
          jobTitle: 'Team Member',
          department: 'Goal Operations',
          about: 'No profile data available.',
          avatarColor: '#2563eb'
        };
        this.buildProfileFields();
      }
    });
  }

  private buildProfileFields(): void {
    const name = this.profileData?.name ?? 'Unknown User';
    const email = `${this.user?.employeeId ?? 'user'}@${this.profileData?.emailDomain ?? 'goalsheet.app'}`;
    const role = this.user?.role ?? 'Member';

    this.profileFields = [
      { label: 'Name', value: name },
      { label: 'Email', value: email },
      { label: 'Employee ID', value: this.user?.employeeId ?? 'Unknown' },
      { label: 'Role', value: role },
      { label: 'Job Title', value: this.profileData?.jobTitle ?? 'N/A' },
      { label: 'Department', value: this.profileData?.department ?? 'N/A' },
      { label: 'Location', value: this.profileData?.location ?? 'N/A' },
      { label: 'Phone', value: this.profileData?.phone ?? 'N/A' }
    ];
  }

  selectTab(tab: string): void {
    this.selectedTab = tab;
  }

  updateProfile(): void {
    alert('Profile settings saved successfully.');
  }
}
