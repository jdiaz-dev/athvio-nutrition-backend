import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { Patient } from 'src/modules/patients/patients/infrastructure/out/patient.schema';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientForWebDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patient: string;
}

@ObjectType()
export class GetPatientForWebResponse extends Patient {}
