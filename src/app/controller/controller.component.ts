import { Component, OnInit } from '@angular/core';
import {DrinksService} from '../drinks.service';


@Component({
  selector: 'app-controller',
  templateUrl: './controller.component.html',
  styleUrls: ['./controller.component.css']
})
export class ControllerComponent implements OnInit {

  cocktail: any;
  ingredientList: {name: string, measure: string}[] = [];

  constructor(private drinkService: DrinksService) { }
  ngOnInit() {
  }

  getDrink() {
    this.drinkService.getDrink().subscribe(beverage => {
      this.cocktail = beverage;
      this.ingredientList = [];
      for (let i = 1; i <= 15; i++) {
        const name = beverage['strIngredient' + i];
        if (name && name.trim()) {
          this.ingredientList.push({
            name: name.trim(),
            measure: (beverage['strMeasure' + i] || '').trim()
          });
        }
      }
    });
  }

}
