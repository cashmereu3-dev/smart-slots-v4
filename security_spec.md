# Security Specification for BookFree

## Data Invariants
1. A business MUST have a unique slug.
2. Only the owner (UID) can modify business details, services, or staff.
3. Appointments can be created by anyone but must reference a valid business.
4. Business profiles are only visible to the public if `subscription_status` is not `cancelled`.
5. Critical fields like `ownerId` and `createdAt` are immutable after creation.
6. `subscription_status` can only be modified by system/admin (or owner cannot escalate their own trial).

## The Dirty Dozen Payloads (Targeting Rejection)
1. **Identity Spoofing**: Attempt to create a business with someone else's UID as `ownerId`.
2. **Slug Hijacking**: Attempt to update a business slug to one already taken (handled by rules or uniqueness logic).
3. **Ghost Field Injection**: Attempt to add `isAdmin: true` to a business document.
4. **Trial Escalation**: Attempt to change `subscription_status` from `past_due` to `active` via client SDK.
5. **Orphaned Appointment**: Create an appointment for a `businessId` that doesn't exist.
6. **Immutable Breach**: Attempt to change `createdAt` on an existing business.
7. **Cross-Owner Write**: User A tries to delete User B's service.
8. **Large Payload Attack**: Send a 1MB string for a staff member's name.
9. **Invalid ID**: Use a document ID containing malicious scripts or over 128 characters.
10. **State Shortcut**: Attempt to set appointment status to `confirmed` during initial creation (must start as `pending`).
11. **PII Leak**: Attempt to list all appointments for a business as an unauthenticated user.
12. **Unauthorized Subscription Modify**: Attempt to modify `stripe_customer_id` after it's set.
