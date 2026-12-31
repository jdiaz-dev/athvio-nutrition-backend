import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsNumber } from 'class-validator';

@InputType()
export class CalculateNutrientsByMeasureDto {
  @Field()
  @IsUUID(7)
  internalFood: string;

  @Field()
  @IsNumber()
  amount: number;

  @Field()
  @IsNumber()
  weightInGrams: number;
}
