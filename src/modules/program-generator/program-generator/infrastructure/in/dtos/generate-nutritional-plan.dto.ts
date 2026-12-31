import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, IsDate, IsUUID, IsNumber, Max, ValidateNested } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class PatientMacrosInput {
  @Field()
  @IsNumber()
  carbs: number;

  @Field()
  @IsNumber()
  protein: number;

  @Field()
  @IsNumber()
  fat: number;

  @Field()
  @IsNumber()
  calories: number;
}

@InputType()
export class GenerateNutritionalPlanDto {
  @Field(() => [String])
  @IsArray()
  @ArrayNotEmpty()
  @IsUUID(uuidVersion, { each: true })
  diseaseCauses: string[];

  @Field(() => [String])
  @IsArray()
  @ArrayNotEmpty()
  @IsUUID(uuidVersion, { each: true })
  nutritionalPreferences: string[];

  @Field(() => [String])
  @IsArray()
  @ArrayNotEmpty()
  @IsUUID(uuidVersion, { each: true })
  diseases: string[];

  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsDate()
  startDate: Date;

  @Field()
  @Max(7)
  @IsNumber()
  totalDays: number;

  @Field()
  @Max(4)
  @IsNumber()
  mealsByDay: number;

  @Field(() => PatientMacrosInput)
  @ValidateNested()
  @Type(() => PatientMacrosInput)
  macros: PatientMacrosInput;
}
