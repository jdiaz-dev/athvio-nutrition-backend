import { Field, InputType } from '@nestjs/graphql';
import { IsDateString, IsUUID } from 'class-validator';
import { GetRecordsBaseDto } from 'src/shared/infrastructure/nestjs/dtos/get-records-base.dto';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientPlansForWebDto extends GetRecordsBaseDto {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;

  @Field()
  @IsDateString()
  startDate: string;

  @Field()
  @IsDateString()
  endDate: string;
}
