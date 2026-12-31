import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/uuid.constants';

@InputType()
export class SubscribePublishedMessageDto {
  @Field({ nullable: true })
  @IsUUID(uuidVersion)
  professional?: string;

  @Field(() => String)
  @IsUUID(uuidVersion)
  patient: string;
}
