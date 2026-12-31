import { Field, InputType } from '@nestjs/graphql';
import { IsEnum, IsUUID } from 'class-validator';
import { ManageProgramTags } from 'src/shared/enums/project';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class ManageProgramTagDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  program: string;

  @Field()
  @IsUUID(uuidVersion)
  programTag: string;

  @Field(() => String)
  @IsEnum(ManageProgramTags)
  action: string;
}
