import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CreateGoalsComponent } from './create-goals/create-goals.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { SummaryComponent } from './summary/summary.component';
import { empty } from 'rxjs';
import { EmployeeListComponent } from './employee-list/employee-list.component';

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: {
      navLabel: 'Dashboard',
      icon: 'fas fa-home'
    }
  },
  {
    path: 'summary',
    component: SummaryComponent,
    data: {
      navLabel: 'Summary',
      icon: 'fas fa-chart-bar'
    }
  },
  {
    path: 'create-goals',
    component: CreateGoalsComponent,
    data: {
      navLabel: 'My Goals',
      icon: 'fas fa-list'
    }
  },
  {
    path: 'employees',
    component: EmployeeListComponent,
    data: {
      navLabel: 'Employees',
      icon: 'fas fa-users'
    }
  },
  {
    path: 'profile',
    component: ProfileComponent,
    data: {
      navLabel: 'Profile',
      icon: 'fas fa-user-circle'
    }
  },
  {
    path: 'employees',
    component: EmployeeListComponent,
    data: {
      navLabel: 'Employees',
      icon: 'people'
    }
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
