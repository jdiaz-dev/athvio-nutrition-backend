import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class GetNutritionalMealDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  nutritionalMeal: string;
}
