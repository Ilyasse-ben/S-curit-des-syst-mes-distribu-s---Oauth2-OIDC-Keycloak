import { CanActivateFn } from '@angular/router';
import {
  AuthGuardData,
  createAuthGuard
} from 'keycloak-angular';

const isAccessAllowed = async (
  route: any,
  state: any,
  authData: AuthGuardData
): Promise<boolean> => {

  return authData.authenticated;
};

export const authGuard =
  createAuthGuard<CanActivateFn>(isAccessAllowed);