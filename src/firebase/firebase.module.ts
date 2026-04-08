import { Module } from '@nestjs/common';
import { FirebaseService } from './firebase.service.js';

@Module({
  providers: [FirebaseService],
  exports: [FirebaseService], // ⭐ allows other modules to use it
})
export class FirebaseModule {}