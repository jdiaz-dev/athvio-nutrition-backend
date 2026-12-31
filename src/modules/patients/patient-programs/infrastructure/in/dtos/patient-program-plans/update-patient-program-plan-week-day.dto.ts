import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsNumber } from 'class-validator';

@InputType()
export class UpdatePatientProgramPlanWeekDayDto {
  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsUUID(7)
  patientProgram: string;

  @Field()
  @IsUUID(7)
  plan: string;

  @Field()
  @IsNumber()
  week: number;

  @Field()
  @IsNumber()
  day: number;
}
