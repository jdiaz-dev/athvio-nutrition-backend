import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsArray, ArrayNotEmpty, ValidateNested, IsNumber } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class FoodInput {
  @Field()
  @IsUUID(uuidVersion)
  internalFood: string;

  @Field()
  @IsNumber()
  amountInGrams: number;
}

@InputType()
export class CalculateFoodsNutrientsDto {
  @Field(() => [FoodInput])
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayNotEmpty()
  internalFoods: FoodInput[];
}
