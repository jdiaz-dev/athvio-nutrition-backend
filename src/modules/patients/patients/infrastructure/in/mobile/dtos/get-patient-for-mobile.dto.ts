import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { GetPatientForWebResponse } from 'src/modules/patients/patients/infrastructure/in/web/dtos/get-patient.dto';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientForMobileDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;
}

@ObjectType()
export class GetPatientForMobileResponse extends GetPatientForWebResponse {}
