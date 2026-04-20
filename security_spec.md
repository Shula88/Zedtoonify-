# ZedToonify Firestore Security Specification

## Data Invariants
1. **Creations** must have a valid `creatorId` matching the authenticated user's UID.
2. **Creations** `createdAt` must be set to `request.time`.
3. **User Profiles** can only be created/updated by the owner of the profile.
4. **Likes** (if implemented as a subcollection or field) must be protected against multi-likes by the same user.
5. **IDs** must be alphanumeric with dashes/underscores and length <= 128.

## The Dirty Dozen Payloads (Rejection Tests)

| # | Test Case | Target Path | Payload | Expected |
|---|---|---|---|---|
| 1 | Identity Spoofing | `/creations/123` | `{ "creatorId": "victim_uid", "image": "..." }` | DENIED |
| 2 | Shadow Field Injection | `/creations/123` | `{ "creatorId": "my_uid", "isAdmin": true, ... }` | DENIED |
| 3 | Future Timestamp | `/creations/123` | `{ "createdAt": "2099-01-01...", ... }` | DENIED |
| 4 | Malicious ID | `/creations/long-id...` | `{ ... }` | DENIED |
| 5 | PII Blanket Read | `/users/victim_uid` | `get()` | DENIED (if not owner) |
| 6 | Unauthorized Delete | `/creations/other_uid_123` | `delete()` | DENIED |
| 7 | Global Creation Read | `/creations` | `list()` | ALLOW (public gallery) |
| 8 | Mutable Creator ID | `/creations/123` | `{ "creatorId": "new_uid" }` | DENIED |
| 9 | Invalid Type (Likes) | `/creations/123` | `{ "likes": "a lot" }` | DENIED |
| 10 | Status Shortcut | `/creations/123` | `{ "status": "verified" }` (if sys only) | DENIED |
| 11 | Empty Keys | `/creations/123` | `{}` | DENIED |
| 12 | Excessive String | `/creations/123` | `{ "name": "A".repeat(2000) }` | DENIED |
