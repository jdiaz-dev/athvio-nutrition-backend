import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';
import { GetUserById } from 'src/modules/auth/users/types/users-types';
import { uuidVersion } from 'src/shared/infrastructure/dtos/uuid.constants';

@InputType()
export class GetPatientUser {
  @Field()
  @IsUUID(uuidVersion)
  patient: string;
}
@ObjectType()
export class GetPatientUserResponse implements Pick<GetUserById, '_id' | 'firstname' | 'lastname'> {
  @Field()
  _id: string;
  @Field()
  firstname: string;
  @Field()
  lastname: string;
}
