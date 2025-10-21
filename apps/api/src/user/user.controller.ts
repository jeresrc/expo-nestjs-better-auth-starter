import { Controller, Get } from '@nestjs/common';
import {
  Session,
  type UserSession,
  Optional,
} from '@thallesp/nestjs-better-auth';

@Controller('users')
export class UserController {
  @Get('me')
  async getProfile(@Session() session: UserSession) {
    return { user: session.user };
  }

  @Get('public')
  async getPublic() {
    return { message: 'Public route' };
  }

  @Get('optional')
  @Optional() // Authentication is optional
  async getOptional(@Session() session: UserSession) {
    return { authenticated: !!session };
  }
}
