import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { MealBodyInput } from 'src/shared/adapters/nestjs/dtos/meal-body.input';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class UpdatePatientProgramMealDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  patientProgram: string;

  @Field()
  @IsUUID(uuidVersion)
  plan: string;

  @Field(() => [MealBodyInput])
  @ValidateNested()
  @Type(() => MealBodyInput)
  meals: MealBodyInput[];
}
