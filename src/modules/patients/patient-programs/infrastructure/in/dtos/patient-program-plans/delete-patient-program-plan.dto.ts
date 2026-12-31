import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class DeletePatientProgramPlanDto {
  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsUUID(7)
  patientProgram: string;

  @Field()
  @IsUUID(7)
  plan: string;
}
