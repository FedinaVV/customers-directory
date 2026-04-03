import { Component } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-error-page',
  imports: [],
  templateUrl: './error-page.html',
  styleUrl: './error-page.scss',
})
export class ErrorPage {
  errorCode: string = '';
  imagePath: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code') || '404';
    this.errorCode = code;

    switch (code) {
      case '401':
        this.imagePath = 'assets/images/401.png';
        break;
      case '404':
        this.imagePath = 'assets/images/404.png';
        break;
      case '500':
        this.imagePath = 'assets/images/500.png';
        break;
      default:
        this.imagePath = 'assets/images/generic.png';
    }
  }

  goAuth() {
    this.router.navigate(['/']);
  }
}
