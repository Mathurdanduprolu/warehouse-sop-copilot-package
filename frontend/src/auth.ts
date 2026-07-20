import { AuthenticationDetails, CognitoUser, CognitoUserPool, type CognitoUserSession } from 'amazon-cognito-identity-js';
import type { RuntimeConfig } from './types';
export type Challenge = { user: CognitoUser; attributes: Record<string, string> };
const sessionToken = (session: CognitoUserSession) => session.getAccessToken().getJwtToken();

export function signIn(config: RuntimeConfig, username: string, password: string): Promise<{ token?: string; challenge?: Challenge }> {
  const user = new CognitoUser({ Username: username, Pool: new CognitoUserPool({ UserPoolId: config.userPoolId, ClientId: config.userPoolClientId }) });
  return new Promise((resolve, reject) => user.authenticateUser(new AuthenticationDetails({ Username: username, Password: password }), {
    onSuccess: (session) => resolve({ token: sessionToken(session) }), onFailure: reject,
    newPasswordRequired: (attributes, requiredAttributes) => {
      const required = Object.fromEntries(requiredAttributes.filter((name: string) => name !== 'email_verified').map((name: string) => [name, attributes[name]]));
      resolve({ challenge: { user, attributes: required } });
    },
  }));
}
export function completePassword(challenge: Challenge, password: string): Promise<string> {
  return new Promise((resolve, reject) => challenge.user.completeNewPasswordChallenge(password, challenge.attributes, { onSuccess: (session) => resolve(sessionToken(session)), onFailure: reject }));
}
