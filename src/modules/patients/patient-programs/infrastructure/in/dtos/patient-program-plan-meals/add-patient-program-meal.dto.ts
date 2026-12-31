import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsUUID, ValidateNested } from 'class-validator';
import { MealBodyInput } from 'src/shared/infrastructure/nestjs/dtos/meal-body.input';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class AddPatientProgramMealDto {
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
