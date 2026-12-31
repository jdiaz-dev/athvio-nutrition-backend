import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { Note } from 'src/modules/patients/notes/infrastructure/out/note.schema';
import { GetRecordsBaseDto } from 'src/shared/infrastructure/nestjs/dtos/get-records-base.dto';
import { GetRecordsResponse } from 'src/shared/infrastructure/nestjs/dtos/get-records-response';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetNotesDto extends GetRecordsBaseDto {
  @Field()
  @IsUUID(uuidVersion)
  professional: string;

  @Field()
  @IsUUID(uuidVersion)
  patient: string;
}

@ObjectType()
export class GetNotesResponse extends GetRecordsResponse {
  @Field(() => [Note])
  data: Note[];
}
