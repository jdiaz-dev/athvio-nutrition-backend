import { UseGuards } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import { AuthorizationGuard } from 'src/modules/auth/auth/infrastructure/in/web/guards/authorization.guard';
import { GetPatientUser } from 'src/modules/auth/users/infrastructure/in/mobile/dtos/get-patient-user-info';

import { User } from 'src/modules/auth/users/infrastructure/out/user.schema';
import { UserManagamentService } from 'src/modules/auth/users/application/user-management.service';
import { AuthorizationPatientGuard } from 'src/shared/infrastructure/nestjs/guards/authorization-patient.guard';
import { GetUserDto } from 'src/modules/auth/users/infrastructure/in/web/dtos/get-user.dto';
import { GetUserById } from 'src/modules/auth/users/types/users-types';

//todo: deprecate this class? , I am getting fullname and surnname patient from getPatientForMobile query
@Resolver()
export class UsersMobileResolver {
  constructor(private readonly ums: UserManagamentService) {}
  //public endpoint
  @Query(() => User)
  getUser(@Args('input') dto: GetUserDto): Promise<GetUserById> {
    return this.ums.getUserByUuid(dto.user);
  }
  @UseGuards(...[AuthorizationGuard, AuthorizationPatientGuard])
  @Query(() => User)
  getPatientUserForMobile(@Args('input') dto: GetPatientUser) {
    return this.ums.getUserThroughPatient(dto.patient);
  }
}
