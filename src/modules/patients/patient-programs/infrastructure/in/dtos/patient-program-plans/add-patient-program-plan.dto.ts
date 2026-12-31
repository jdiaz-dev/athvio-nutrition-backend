import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsUUID, ValidateNested } from 'class-validator';
import { PlanBodyInput } from 'src/shared/adapters/nestjs/dtos/plan-body.input';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class AddPatientProgramPlanDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  patientProgram: string;

  @Field()
  @ValidateNested()
  @Type(() => PlanBodyInput)
  planBody: PlanBodyInput;
}
