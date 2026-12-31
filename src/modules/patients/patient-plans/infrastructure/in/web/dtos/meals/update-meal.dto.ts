import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsUUID, ValidateNested } from 'class-validator';
import { MealBodyInput } from 'src/shared/adapters/nestjs/dtos/meal-body.input';

@InputType()
export class UpdatePlanMealDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsUUID(7)
  patientPlan: string;

  @Field(() => [MealBodyInput])
  @ValidateNested()
  @Type(() => MealBodyInput)
  meals: MealBodyInput[];
}
