import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class GetPatientProgramDto {
  @Field()
  @IsUUID(7)
  patient: string;

  @Field()
  @IsUUID(7)
  patientProgram: string;

  plan?: string;
}
