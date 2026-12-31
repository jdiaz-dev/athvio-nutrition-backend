import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, IsOptional } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetChatDto {
  @Field({ nullable: true })
  @IsUUID(uuidVersion)
  @IsOptional()
  professional?: string;

  @Field()
  @IsUUID(uuidVersion)
  patient: string;
}
