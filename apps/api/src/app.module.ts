import { Module } from '@nestjs/common';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth'; // Your Better Auth instance
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
@Module({
  imports: [AuthModule.forRoot(auth)],
  controllers: [AppController, UserController],
  providers: [AppService],
})
export class AppModule {}
