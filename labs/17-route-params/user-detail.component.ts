import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css'
})
export class UserDetailComponent implements OnInit {
  userId: string | null = null;
  queryParams: any = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get route parameter
    this.userId = this.route.snapshot.paramMap.get('id');
    
    // Get query parameters
    this.queryParams = this.route.snapshot.queryParams;
    
    // Subscribe to parameter changes
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
    });
    
    // Subscribe to query parameter changes
    this.route.queryParams.subscribe(params => {
      this.queryParams = params;
    });
  }

  navigateWithParams() {
    this.router.navigate(['/user', '123'], {
      queryParams: { tab: 'profile', view: 'details' }
    });
  }

  updateQueryParams() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: 'settings', view: 'edit' },
      queryParamsHandling: 'merge'
    });
  }
}

