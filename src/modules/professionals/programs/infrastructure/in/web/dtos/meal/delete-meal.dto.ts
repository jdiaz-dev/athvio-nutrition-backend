import { Field, InputType } from '@nestjs/graphql';
import { ArrayNotEmpty, IsArray, IsUUID } from 'class-validator';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class DeleteMealDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  program: string;

  @Field()
  @IsUUID(uuidVersion)
  plan: string;

  @Field(() => [String])
  @IsArray()
  @ArrayNotEmpty()
  @IsUUID(uuidVersion, { each: true })
  meals: string[];
}
