import { Field, InputType } from '@nestjs/graphql';
import { IsInt, IsUUID, IsNumber, Min } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class DuplicatePatientProgramPlanDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsUUID(uuidVersion)
  patientProgram: string;

  @Field()
  @IsUUID(uuidVersion)
  plan: string;

  @Field()
  @IsNumber()
  @IsInt()
  @Min(1)
  week: number;

  @Field()
  @IsNumber()
  @IsInt()
  @Min(1)
  day: number;
}
