import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { Patient } from 'src/modules/patients/patients/infrastructure/out/patient.schema';
import { GetRecordsBaseDto } from 'src/shared/infrastructure/nestjs/dtos/get-records-base.dto';
import { GetRecordsResponse } from 'src/shared/infrastructure/nestjs/dtos/get-records-response';
import { PatientState } from 'src/shared/enums/project';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientsDto extends GetRecordsBaseDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field(() => String)
  @IsEnum(PatientState)
  state!: PatientState;
}

@ObjectType()
export class GetPatientsResponse extends GetRecordsResponse {
  @Field(() => [Patient])
  data: Patient[];
}
