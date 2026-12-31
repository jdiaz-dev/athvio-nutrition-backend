import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateProgramTagDto } from 'src/modules/professionals/program-tags/infrastructure/in/dtos/create-program-tag.dto';
import { DeleteProgramTagDto } from 'src/modules/professionals/program-tags/infrastructure/in/dtos/delete-program-tag.dto';
import { GetProgramTagsDto } from 'src/modules/professionals/program-tags/infrastructure/in/dtos/get-program-tags.dto';
import { UpdateProgramTagDto } from 'src/modules/professionals/program-tags/infrastructure/in/dtos/update-program-tag.dto';
import { ProgramTag } from 'src/modules/professionals/program-tags/infrastructure/out/program-tag.schema';
import { ProgramTagsManagerService } from 'src/modules/professionals/program-tags/application/program-tags-manager.service';
import { AuthorizationGuard } from 'src/modules/auth/auth/infrastructure/in/web/guards/authorization.guard';
import { AuthorizationProfessionalGuard } from 'src/shared/infrastructure/nestjs/guards/authorization-professional.guard';
import { IUserContext } from 'src/shared/interfaces/user-context';
import { CurrentUser } from 'src/shared/infrastructure/nestjs/decorators/current-user.decorator';

@Resolver()
@UseGuards(...[AuthorizationGuard, AuthorizationProfessionalGuard])
export class ProgramTagsResolver {
  constructor(private ptms: ProgramTagsManagerService) {}

  @Mutation(() => ProgramTag)
  createProgramTag(@Args('input') dto: CreateProgramTagDto): Promise<ProgramTag> {
    return this.ptms.createProgramTag(dto);
  }

  @Query(() => [ProgramTag])
  async getProgramTags(@Args('input') dto: GetProgramTagsDto): Promise<ProgramTag[]> {
    const programTag = await this.ptms.getProgramTags(dto);
    return programTag;
  }

  @Mutation(() => ProgramTag)
  async updateProgramTag(@Args('input') dto: UpdateProgramTagDto): Promise<ProgramTag> {
    return this.ptms.updateProgramTag(dto);
  }

  @Mutation(() => ProgramTag)
  deleteProgramTag(@Args('input') dto: DeleteProgramTagDto, @CurrentUser() context: IUserContext): Promise<ProgramTag> {
    context;
    return this.ptms.deleteProgramTag(dto);
  }
}
