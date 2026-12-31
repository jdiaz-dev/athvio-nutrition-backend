import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsNumber } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CalculateNutrientsByMeasureDto {
  @Field()
  @IsUUID(uuidVersion)
  internalFood: string;

  @Field()
  @IsNumber()
  amount: number;

  @Field()
  @IsNumber()
  weightInGrams: number;
}
