# 07 Early access

## Fields

| Field | Rule | Message |
| --- | --- | --- |
| Role | Required | Choose buyer or rights holder. |
| Name | Required | Enter your name. |
| Work email | Required, valid shape | Enter your work email. / Enter an email like name@company.com. |
| Company | Required | Enter your company. |

## Behaviour

- Errors appear on submit, next to the field, and clear as the visitor types.
- Focus moves to the first problem.
- While sending, the button says "Sending" and ignores further presses.
- Success replaces the form, takes focus and says plainly that nothing was sent.
- **Failure state:** use an email starting with `error@`. Everything typed is kept.
- Arriving from a track or an audience panel fills in the role.
