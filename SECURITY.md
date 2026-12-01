# Security policy

## Supported versions

| Version | Supported |
|---|---|
| 0.19.x | Yes |
| Older | No |

Only the latest minor release receives security fixes. Upgrade before reporting.

## Reporting a vulnerability

Do not open a public issue for a security problem.

Report it privately through [GitHub security advisories](https://github.com/thzero/library_id_shortuuid/security/advisories/new). Include:

- the version of `@thzero/library_id_shortuuid` affected
- a description of the problem and its impact
- steps or code to reproduce it

You should get an acknowledgment within 7 days. Once a fix is released the advisory is published with credit to the reporter, unless you ask otherwise.

## Deployment notes

- Ids are uuid v4 values (122 random bits from a cryptographically secure source). The short form is the same value encoded in base58, not a shorter or weaker id.
- `translateToShortId` throws unless its input is a valid uuid, and `translateToId` throws unless its input is a valid short uuid. When ids come from a request, catch the error and return a client error instead of letting it surface as a server error.
- `setAlphabet`, `setLengthLong` and `setLengthShort` do nothing. A uuid's length and alphabet are fixed.
