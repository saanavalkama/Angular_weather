import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Favorite{
  _id: string,
  cityName:string,
  latitude: number,
  longitude: number
}


@Injectable({
  providedIn: 'root',
})
export class FavoritesStore {

  private favorites = signal<Favorite[]>([])

  private http = inject(HttpClient)

  readonly all = this.favorites.asReadonly()

  load(){
    this.http.get<Favorite[]>('http://localhost:3000/api/favorites').subscribe(f =>{
      this.favorites.set(f)
    }
      
    )
  }

  add(fav: {cityName: string, latitude: number, longitude: number}){
    this.http.post<Favorite>('http://localhost:3000/api/favorites',fav).subscribe(newFav => {
      this.favorites.update(f=> [...f, newFav])
    })
  }

  remove(id: string){
    this.http.delete(`http://localhost:3000/api/favorites/${id}`)
    .subscribe(()=>{
      this.favorites.update(f => f.filter(fav => fav._id !== id))
    })
  }
}
