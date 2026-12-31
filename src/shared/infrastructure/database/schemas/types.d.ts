import { Meal } from 'src/shared/infrastructure/database/schemas/meal-plan';

export type RequiredDataMeal = Omit<Meal, '_id' | 'isDeleted' | 'createdAt' | 'updatedAt'>;
