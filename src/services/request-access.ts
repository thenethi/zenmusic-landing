import type { AccessValues } from '../lib/validate-access';
import { simulateRequest } from './request';

/** Use an email that starts with this to see the failed state. Nothing is ever sent. */
const ERROR_EMAIL = 'error@';

export const requestAccess = (values: AccessValues): Promise<void> =>
  simulateRequest(() => undefined, { delay: 900, fail: values.email.trim().toLowerCase().startsWith(ERROR_EMAIL) });
