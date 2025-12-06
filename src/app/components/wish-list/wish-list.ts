import { Router } from '@angular/router';
import { MovieService } from './../../services/movie-service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-wish-list',
  imports: [],
  templateUrl: './wish-list.html',
  styleUrl: './wish-list.css',
})
export class WishList {
  movieService=inject(MovieService)
  router=inject(Router)
  wishlist=this.movieService.wishList
    navigateTo(id:number){
    this.router.navigate(['', id])
  }
}
