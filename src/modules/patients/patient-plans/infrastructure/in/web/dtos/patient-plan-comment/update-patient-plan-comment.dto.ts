import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsString } from 'class-validator';

@InputType()
export class UpdatePatientPlanCommentDto {
  @IsUUID(7)
  @Field()
  patientPlanId: string;

  @IsUUID(7)
  @Field()
  patientId: string;

  @IsUUID(7)
  @Field()
  commentId: string;

  @Field()
  @IsString()
  message: string;
}
