import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class VerifyPaymentDto {
  @Field()
  @IsUUID(uuidVersion)
  externalId: string;
}

@ObjectType()
export class VerificationPaymentResponse {
  @Field()
  isSucceded: boolean;
}
