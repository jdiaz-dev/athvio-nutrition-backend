import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class DeletePatientPlanCommentDto {
  @IsUUID(uuidVersion)
  @Field()
  patientPlanId: string;

  @IsUUID(uuidVersion)
  @Field()
  patientId: string;

  @IsUUID(uuidVersion)
  @Field()
  commentId: string;
}
