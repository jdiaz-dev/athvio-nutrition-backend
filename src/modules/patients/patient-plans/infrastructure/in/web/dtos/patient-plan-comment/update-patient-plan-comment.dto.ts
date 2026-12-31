import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class UpdatePatientPlanCommentDto {
  @IsUUID(uuidVersion)
  @Field()
  patientPlanId: string;

  @IsUUID(uuidVersion)
  @Field()
  patientId: string;

  @IsUUID(uuidVersion)
  @Field()
  commentId: string;

  @Field()
  @IsString()
  message: string;
}
