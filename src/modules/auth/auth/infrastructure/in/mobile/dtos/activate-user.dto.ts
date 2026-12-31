import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class ActivatePatientDto {
  @Field()
  @IsUUID(uuidVersion)
  user: string;

  @Field()
  @IsString()
  password: string;
}
