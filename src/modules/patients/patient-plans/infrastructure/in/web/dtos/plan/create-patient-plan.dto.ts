import { Field, InputType } from '@nestjs/graphql';
import { IsDate, IsUUID, IsOptional, IsString } from 'class-validator';
import { MealBodyInput } from 'src/shared/infrastructure/nestjs/dtos/meal-body.input';
import { Meal } from 'src/shared/infrastructure/database/schemas/meal-plan';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class CreatePatientPlanDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsDate()
  assignedDate: Date;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  title: string;

  @Field(() => [MealBodyInput])
  @IsOptional()
  meals: [Meal] | [MealBodyInput];
}
