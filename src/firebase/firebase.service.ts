import { Injectable, OnModuleInit } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import admin from 'firebase-admin';

@Injectable()
export class FirebaseService implements OnModuleInit {
  onModuleInit() {
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert(this.getServiceAccount()),
      });
    }
  }

  async verifyIdToken(idToken: string) {
    return admin.auth().verifyIdToken(idToken);
  }

  private getServiceAccount(): admin.ServiceAccount {
    const inlineJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    const filePath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

    if (inlineJson) {
      return this.parseServiceAccount(inlineJson);
    }

    if (filePath) {
      const fileContents = readFileSync(resolve(filePath), 'utf8');
      return this.parseServiceAccount(fileContents);
    }

    throw new Error(
      'Firebase credentials are missing. Set FIREBASE_SERVICE_ACCOUNT_JSON or FIREBASE_SERVICE_ACCOUNT_PATH.',
    );
  }

  private parseServiceAccount(rawValue: string): admin.ServiceAccount {
    const serviceAccount = JSON.parse(rawValue) as admin.ServiceAccount;

    if (serviceAccount.privateKey) {
      serviceAccount.privateKey = serviceAccount.privateKey.replace(/\\n/g, '\n');
    }

    return serviceAccount;
  }
}
