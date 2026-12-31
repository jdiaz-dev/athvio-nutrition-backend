import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class UpdatePatientGroupDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patientGroup: string;

  @Field()
  @IsString()
  groupName: string;
}
