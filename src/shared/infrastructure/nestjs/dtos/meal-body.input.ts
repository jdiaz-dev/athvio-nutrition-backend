import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsArray, IsNumber, IsString, ValidateNested, IsOptional, Matches } from 'class-validator';
import { IngredientDetailsInput } from 'src/shared/infrastructure/nestjs/dtos/ingredient-detail-input';
import { MacrosInput } from 'src/shared/infrastructure/nestjs/dtos/macros-input.dto';
import { UploadScalar } from 'src/shared/infrastructure/nestjs/graphql/upload.scalar';

export const MEAL_TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

@InputType()
export class MealBodyInput {
  @Field({ nullable: true })
  @IsOptional()
  meal?: string;

  @Field({ nullable: true })
  @IsNumber()
  @IsOptional()
  position: number;

  @Field()
  @IsString()
  mealTag: string;

  @Field()
  @IsString()
  @Matches(MEAL_TIME_REGEX, { message: 'time must be a valid 24-hour time in HH:mm format (e.g. 15:30)' })
  time: string;

  @Field()
  @IsString()
  name: string;

  @Field(() => UploadScalar || String, { nullable: true })
  @IsOptional()
  image?: UploadScalar | string;

  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  imageSource?: string;

  @Field(() => [IngredientDetailsInput], { nullable: false })
  @IsArray()
  @ValidateNested()
  ingredientDetails: IngredientDetailsInput[];

  @Field()
  @IsString()
  cookingInstructions: string;

  @Field(() => MacrosInput)
  @ValidateNested()
  @Type(() => MacrosInput)
  macros: MacrosInput;
}
