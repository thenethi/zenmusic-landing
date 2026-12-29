export type Role = 'buyer' | 'holder';

export interface AccessValues {
  role: Role | null;
  name: string;
  email: string;
  company: string;
}

export type AccessErrors = Partial<Record<keyof AccessValues, string>>;

/** The order on the page, so focus can move to the first problem. */
export const FIELD_ORDER = ['role', 'name', 'email', 'company'] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAccess(values: AccessValues): AccessErrors {
  const errors: AccessErrors = {};
  const email = values.email.trim();
  if (!values.role) errors.role = 'Choose buyer or rights holder.';
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!email) errors.email = 'Enter your work email.';
  else if (!EMAIL.test(email)) errors.email = 'Enter an email like name@company.com.';
  if (!values.company.trim()) errors.company = 'Enter your company.';
  return errors;
}
