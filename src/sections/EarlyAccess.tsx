import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { Film } from '../components/Film';
import { Shot } from '../components/Shot';
import ui from '../components/ui.module.css';
import { cx } from '../lib/cx';
import { FIELD_ORDER, validateAccess, type AccessErrors, type Role } from '../lib/validate-access';
import { requestAccess } from '../services/request-access';
import styles from './EarlyAccess.module.css';

const ROLES: { value: Role; label: string }[] = [
  { value: 'buyer', label: 'Buyer' },
  { value: 'holder', label: 'Rights holder' },
];

const FIELDS = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Work email', type: 'email', autoComplete: 'email' },
  { id: 'company', label: 'Company', type: 'text', autoComplete: 'organization' },
] as const;

interface Props {
  role: Role | null;
  /** The track the visitor asked about, if they came from a search result. */
  trackTitle: string | null;
  onRole: (role: Role) => void;
}

export function EarlyAccess({ role, trackTitle, onRole }: Props) {
  const [text, setText] = useState({ name: '', email: '', company: '' });
  const [errors, setErrors] = useState<AccessErrors>({});
  const [status, setStatus] = useState<'editing' | 'sending' | 'failed' | 'done'>('editing');
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // Arriving from a track or an audience panel can fix this error from outside the form.
  const roleError = role ? undefined : errors.role;

  useEffect(() => {
    if (status === 'done') done.current?.focus();
  }, [status]);

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (status === 'sending') return;
    const values = { role, ...text };
    const found = validateAccess(values);
    setErrors(found);
    const firstProblem = FIELD_ORDER.find((field) => found[field]);
    if (firstProblem) {
      form.current?.querySelector<HTMLInputElement>(`[name="${firstProblem}"]`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await requestAccess(values);
      setStatus('done');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <Shot id="access" className={styles.access} aria-labelledby="access-title" backdrop={<Film clip="dome" />}>
      <h2 id="access-title">Get in early</h2>
      <div className={styles.card}>
        {status === 'done' ? (
          <div ref={done} className={styles.done} tabIndex={-1} role="status">
            <h3>You’re on the list, {text.name.trim()}</h3>
            <p>As this is a demo, nothing was sent.</p>
          </div>
        ) : (
          <form ref={form} className={styles.form} noValidate onSubmit={(event) => void submit(event)}>
            {trackTitle && <p>Your request is about “{trackTitle}”.</p>}
            <fieldset aria-describedby={roleError && 'role-error'}>
              <legend>I am a</legend>
              <div className={styles.roles}>
                {ROLES.map(({ value, label }) => (
                  <label key={value}>
                    <input type="radio" name="role" value={value} checked={role === value} onChange={() => onRole(value)} />
                    {label}
                  </label>
                ))}
              </div>
              {roleError && (
                <p id="role-error" className={styles.error}>
                  {roleError}
                </p>
              )}
            </fieldset>
            {FIELDS.map(({ id, label, type, autoComplete }) => (
              <div key={id} className={styles.field}>
                <label htmlFor={id}>{label}</label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  autoComplete={autoComplete}
                  required
                  value={text[id]}
                  aria-invalid={Boolean(errors[id])}
                  aria-describedby={errors[id] && `${id}-error`}
                  onChange={(event) => {
                    setText({ ...text, [id]: event.target.value });
                    setErrors({ ...errors, [id]: undefined });
                  }}
                />
                {errors[id] && (
                  <p id={`${id}-error`} className={styles.error}>
                    {errors[id]}
                  </p>
                )}
              </div>
            ))}
            <div>
              {/* aria-disabled keeps keyboard focus on the button while it sends */}
              <button className={cx(ui.button, ui.onLight)} style={{ width: '100%' }} aria-disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending' : 'Request early access'}
              </button>
              <p className={styles.error} role="alert">
                {status === 'failed' && 'That didn’t go through. Your details are still here, so please try again.'}
              </p>
            </div>
          </form>
        )}
      </div>
    </Shot>
  );
}
