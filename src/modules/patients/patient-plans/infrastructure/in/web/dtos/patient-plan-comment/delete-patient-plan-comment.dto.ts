import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class DeletePatientPlanCommentDto {
  @IsUUID(7)
  @Field()
  patientPlanId: string;

  @IsUUID(7)
  @Field()
  patientId: string;

  @IsUUID(7)
  @Field()
  commentId: string;
}
