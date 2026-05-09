// create-goals.component.ts

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Goal {
  id: number;
  title: string;
  description: string;
  month: string;
  status: string;
  startDate: string;
  endDate: string;
  lastUpdated: string;
}

interface Tab {
  display: string;
  status: string | null;
}

@Component({
  selector: 'app-create-goals',
  templateUrl: './create-goals.component.html',
  styleUrls: ['./create-goals.component.scss']
})
export class CreateGoalsComponent {

  selectedTab: string = 'All';

  goalForm: FormGroup;

  months: string[] = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ];

  tabs: Tab[] = [
    { display: 'All', status: null },
    { display: 'Draft', status: 'DRAFT' },
    { display: 'Submitted', status: 'SUBMITTED' },
    { display: 'TL Reviewed', status: 'TL REVIEWED' },
    { display: 'Approved', status: 'APPROVED' },
    { display: 'Rejected', status: 'REJECTED' },
    { display: 'Locked', status: 'LOCKED' }
  ];

  goals: Goal[] = [
    {
      id: 1,
      title: 'Improve API Performance',
      description: 'Improve backend API speed',
      month: 'May 2025',
      status: 'SUBMITTED',
      startDate: '2025-05-01',
      endDate: '2025-05-31',
      lastUpdated: '20 May 2025'
    },
    {
      id: 2,
      title: 'Employee Onboard',
      description: 'Onboard new employees',
      month: 'May 2025',
      status: 'TL REVIEWED',
      startDate: '2025-05-01',
      endDate: '2025-05-30',
      lastUpdated: '18 May 2025'
    }
  ];

  constructor(private fb: FormBuilder) {

    this.goalForm = this.fb.group({

      title: ['', Validators.required],

      description: ['', Validators.required],

      startDate: ['', Validators.required],

      endDate: ['', Validators.required],

      month: ['', Validators.required]

    });

  }

  selectTab(tab: Tab): void {

    this.selectedTab = tab.display;

  }

  filteredGoals(): Goal[] {

    const tab = this.tabs.find(t => t.display === this.selectedTab);

    if (!tab || !tab.status) {

      return this.goals;

    }

    return this.goals.filter(goal => goal.status === tab.status);

  }

  getStatusClass(status: string): string {

    switch (status) {

      case 'SUBMITTED':
        return 'bg-warning text-dark';

      case 'TL REVIEWED':
        return 'bg-info text-dark';

      case 'APPROVED':
        return 'bg-success';

      case 'REJECTED':
        return 'bg-danger';

      case 'LOCKED':
        return 'bg-secondary';

      case 'DRAFT':
        return 'bg-light text-dark border';

      default:
        return 'bg-secondary';

    }

  }

  submitGoal(): void {

    if (this.goalForm.valid) {

      const formValue = this.goalForm.value;

      const newGoal: Goal = {

        id: this.goals.length + 1,

        title: formValue.title,

        description: formValue.description,

        month: formValue.month,

        status: 'SUBMITTED',

        startDate: formValue.startDate,

        endDate: formValue.endDate,

        lastUpdated: new Date().toLocaleDateString()

      };

      this.goals.unshift(newGoal);

      console.log('Submitted Goal:', newGoal);

      this.goalForm.reset();

    } else {

      this.goalForm.markAllAsTouched();

    }

  }

  saveDraft(): void {

    const formValue = this.goalForm.value;

    const draftGoal: Goal = {

      id: this.goals.length + 1,

      title: formValue.title,

      description: formValue.description,

      month: formValue.month,

      status: 'DRAFT',

      startDate: formValue.startDate,

      endDate: formValue.endDate,

      lastUpdated: new Date().toLocaleDateString()

    };

    this.goals.unshift(draftGoal);

    console.log('Draft Saved:', draftGoal);

    this.goalForm.reset();

  }

  cancelGoal(): void {

    this.goalForm.reset();

  }

}