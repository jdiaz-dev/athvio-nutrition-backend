import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, ValidateNested } from 'class-validator';
import {
  CalculatedMacrosInput,
  PatientInformationInput,
} from 'src/modules/patients/planifications/infrastructure/in/dtos/shared-inputs';

@InputType()
export class CreatePlanificationDto {
  @Field()
  @IsUUID(4)
  patient!: string;

  @Field(() => PatientInformationInput)
  @ValidateNested()
  patientInformation: PatientInformationInput;

  @Field(() => CalculatedMacrosInput)
  @ValidateNested()
  configuredMacros!: CalculatedMacrosInput;
}
