import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { NutritionalMeal } from 'src/modules/professionals/nutritional-meals/infrastructure/out/nutritional-meal.schema';
import { NutritionalMealCategories } from 'src/modules/professionals/nutritional-meals/helpers/constants';
import { GetRecordsBaseDto } from 'src/shared/infrastructure/nestjs/dtos/get-records-base.dto';
import { GetRecordsResponse } from 'src/shared/infrastructure/nestjs/dtos/get-records-response';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetNutritionalMealsForPatientDto extends GetRecordsBaseDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field(() => String)
  @IsEnum(NutritionalMealCategories)
  category: NutritionalMealCategories;
}

@ObjectType()
export class GetNutritionalMealsResponse extends GetRecordsResponse {
  @Field(() => [NutritionalMeal])
  data: NutritionalMeal[];
}
