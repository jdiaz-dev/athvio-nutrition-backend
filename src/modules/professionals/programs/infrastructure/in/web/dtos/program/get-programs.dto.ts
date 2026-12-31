import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { Program } from 'src/modules/professionals/programs/infrastructure/out/program.schema';
import { GetRecordsBaseDto } from 'src/shared/infrastructure/nestjs/dtos/get-records-base.dto';
import { GetRecordsResponse } from 'src/shared/infrastructure/nestjs/dtos/get-records-response';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetProgramsDto extends GetRecordsBaseDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;
}

@ObjectType()
export class GetProgramsResponse extends GetRecordsResponse {
  @Field(() => [Program])
  data: Program[];
}
