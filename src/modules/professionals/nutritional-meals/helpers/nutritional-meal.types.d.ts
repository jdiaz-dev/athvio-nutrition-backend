import { NutritionalMeal } from 'src/modules/professionals/nutritional-meals/infrastructure/out/nutritional-meal.schema';

export type GetNutritionalMeals = Pick<NutritionalMeal, 'patient'> & Partial<Pick<Chat, 'professional'>>;
