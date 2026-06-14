/**
 * Aegis Skills — Suggestion Deduplication & Admin Review
 *
 * Public API for the Phase 6 Suggestion Deduplication and
 * Admin Review subsystem. Implements the Partial Overlap
 * Deduplication Lifecycle from Section B of 03_state_machines.md.
 *
 * State machine:
 *   NEW → DUPLICATE_CHECK → {EXACT_DUPLICATE, PARTIAL_OVERLAP, UNIQUE}
 *     → MERGE_PROPOSAL → RESOLVED
 *   AWAITING_ADMIN → {APPROVED → STAGING, REJECTED → CLOSING}
 */

export {
  SuggestionDeduplicator,
  suggestionDeduplicator,
  type DeduplicationResult,
} from './deduplicator.js';

export {
  ReviewFlowHandler,
  reviewFlowHandler,
  type EvaluationResult,
  type ApprovalResult,
  type RejectionResult,
} from './reviewer.js';
