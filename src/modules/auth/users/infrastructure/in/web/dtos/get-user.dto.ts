import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetUserDto {
  @Field()
  @IsUUID(uuidVersion)
  user: string;
}
