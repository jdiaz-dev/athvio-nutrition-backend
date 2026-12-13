import { BadRequestException, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';
import { GetPatientUserResponse } from 'src/modules/auth/users/infrastructure/in/mobile/dtos/get-patient-user-info';
import { UpdateUserDto } from 'src/modules/auth/users/infrastructure/in/web/dtos/update-user.dto';
import { User } from 'src/modules/auth/users/infrastructure/out/user.schema';
import { UsersPersistenceService } from 'src/modules/auth/users/infrastructure/out/users-persistence.service';
import { GetUserById, UpdatePassword, UpdateUser } from 'src/modules/auth/users/types/users-types';
import { GetPatientManagerService } from 'src/modules/patients/patients/application/get-patient-manager.service';
import { ErrorPatientsEnum } from 'src/modules/patients/patients/domain/patient-errors.enum';
import { ErrorUsersEnum } from 'src/modules/auth/users/domain/user-errors.enum';

@Injectable()
export class UserManagamentService {
  constructor(
    private readonly ups: UsersPersistenceService,
    private readonly gps: GetPatientManagerService,
  ) {}

  async createUser(dto: Partial<User>): Promise<User> {
    const user = await this.ups.createUser(dto);
    return user;
  }
  async getUserThroughPatient(patient: string): Promise<GetPatientUserResponse> {
    const { user } = await this.gps.getPatientById(patient);
    if (!user) throw new BadRequestException(ErrorPatientsEnum.PATIENT_NOT_FOUND);
    return await this.getUserById(user as string);
  }
  async updateUser(dto: UpdateUser | UpdatePassword | UpdateUserDto): Promise<User> {
    const patient = await this.ups.updateUser(dto);

    if (patient == null) throw new BadRequestException(ErrorUsersEnum.USER_NOT_FOUND);
    return patient;
  }
  async getUserById(user: string): Promise<GetUserById> {
    const _user = await this.ups.getUserByIdentifier({
      _id: new Types.ObjectId(user),
    });
    if (!_user) throw new BadRequestException(ErrorUsersEnum.USER_NOT_FOUND);
    return _user;
  }
  async getUserByUuid(user: string): Promise<GetUserById> {
    const _user = await this.ups.getUserByIdentifier({
      uuid: user,
    });
    if (!_user) throw new BadRequestException(ErrorUsersEnum.USER_NOT_FOUND);
    return _user;
  }
  async getUserByEmail(email: string): Promise<User> {
    const user = await this.ups.getUserByEmail(email);
    return user;
  }
  async getUserByGoogleSub(googleSub: string): Promise<GetUserById> {
    const user = await this.ups.getUserByIdentifier({ googleSub });
    return user;
  }
}
