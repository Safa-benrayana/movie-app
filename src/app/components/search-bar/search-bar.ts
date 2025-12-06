import { MovieService } from './../../services/movie-service';
import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-search-bar',
  imports: [FontAwesomeModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  faMagnifyingGlass= faMagnifyingGlass

  MovieService=  inject(MovieService)

  updateMovieList(title:string){
      this.MovieService.getMovieList().subscribe(
        response=>this.MovieService.movieList=response.filter(
          movie=>movie.title.toUpperCase().includes(title.toUpperCase())))
      
  }

}
