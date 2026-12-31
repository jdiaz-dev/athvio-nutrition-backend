import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { ManagePatientGroup } from 'src/shared/enums/project';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class ManagePatientGroupDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patient!: string;

  @Field()
  @IsUUID(uuidVersion)
  patientGroup!: string;

  @Field(() => String)
  @IsEnum(ManagePatientGroup)
  action!: ManagePatientGroup;
}
