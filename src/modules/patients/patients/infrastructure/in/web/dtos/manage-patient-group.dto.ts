import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { ManagePatientGroup } from 'src/shared/enums/project';

@InputType()
export class ManagePatientGroupDto {
  @Field()
  @IsUUID(7)
  professional: string;

  @Field()
  @IsUUID(7)
  patient!: string;

  @Field()
  @IsUUID(7)
  patientGroup!: string;

  @Field(() => String)
  @IsEnum(ManagePatientGroup)
  action!: ManagePatientGroup;
}
