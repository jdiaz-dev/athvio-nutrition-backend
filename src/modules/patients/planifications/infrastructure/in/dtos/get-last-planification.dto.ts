import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class GetLastPlanificationDto {
  @Field()
  @IsUUID(uuidVersion)
  patient!: string;
}
