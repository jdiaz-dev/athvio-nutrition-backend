import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { PatientProgram } from 'src/modules/patients/patient-programs/infrastructure/out/patient-program.schema';
import { GetRecordsBaseDto } from 'src/shared/infrastructure/nestjs/dtos/get-records-base.dto';
import { GetRecordsResponse } from 'src/shared/infrastructure/nestjs/dtos/get-records-response';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientProgramsDto extends GetRecordsBaseDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;
}

@ObjectType()
export class GetPatientProgramsResponse extends GetRecordsResponse {
  @Field(() => [PatientProgram])
  data: PatientProgram[];
}
