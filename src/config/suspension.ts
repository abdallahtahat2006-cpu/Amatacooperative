export type SuspensionReasonKey =
  | 'OUTSTANDING_PAYMENT'
  | 'SCHEDULED_MAINTENANCE'
  | 'SERVICE_AGREEMENT'
  | 'CUSTOM';

export interface SuspensionReasonContent {
  title: string;
  description: string;
  secondaryText?: string;
}

/**
 * =============================================================================
 * OPERIX WEBSITE SUSPENSION CONTROL — CENTRALIZED CONFIGURATION
 * =============================================================================
 * Control website suspension across all public routes from this single file.
 *
 * 1. Quick Activation / Restoration:
 *    - Activate suspension:   set SUSPENDED = true
 *    - Restore live site:     set SUSPENDED = false
 *    (Or run `npm run suspend:on` / `npm run suspend:off`)
 *
 * 2. Supported SUSPENSION_REASON options:
 *    - 'OUTSTANDING_PAYMENT'
 *    - 'SCHEDULED_MAINTENANCE'
 *    - 'SERVICE_AGREEMENT'
 *    - 'CUSTOM' (configured via CUSTOM_REASON below)
 *
 * 3. Optional Vercel Environment Variable Overrides:
 *    When set in deployment settings, VITE_SUSPENDED, VITE_SUSPENSION_REASON,
 *    and VITE_SHOW_PORTFOLIO take precedence at build time without code edits.
 * =============================================================================
 */
export const SUSPENDED: boolean = false;

export const SUSPENSION_REASON: SuspensionReasonKey = 'OUTSTANDING_PAYMENT';

export const SHOW_PORTFOLIO: boolean = true;

export const CUSTOM_REASON: SuspensionReasonContent = {
  title: 'Service Notice',
  description:
    'Website services have been temporarily suspended by Operix Web Studio.',
  secondaryText:
    'For further details or service restoration inquiries, please contact Operix.',
};

export const SUSPENSION_REASONS: Record<
  Exclude<SuspensionReasonKey, 'CUSTOM'>,
  SuspensionReasonContent
> = {
  OUTSTANDING_PAYMENT: {
    title: 'Outstanding Payment',
    description:
      'Website service has been temporarily suspended due to an outstanding payment.',
    secondaryText:
      'For service reactivation and further information, please contact Operix.',
  },
  SCHEDULED_MAINTENANCE: {
    title: 'Scheduled Maintenance',
    description:
      'This website is temporarily unavailable while maintenance work is being carried out.',
  },
  SERVICE_AGREEMENT: {
    title: 'Service Agreement Status',
    description:
      'Website services have been temporarily suspended due to a service agreement status.',
  },
};

export const OPERIX_BRAND = {
  name: 'OPERIX',
  subname: 'WEB STUDIO',
  websiteUrl: 'https://operixsys.online',
  heading: 'Website Temporarily Suspended',
  supportingText:
    'Access to this website has been temporarily suspended by its service provider.',
  additionalText:
    'For further information regarding this service or to restore website access, please contact Operix.',
  ctaLabel: 'Visit Operix Website',
  footerTagline: 'Building digital experiences that help businesses grow.',
  copyright: '© Operix. All rights reserved.',
  logoWebp: '/operix/operix-logo.webp',
  logoFallback: '/operix/operix-logo.png',
} as const;

export const OPERIX_SELECTED_WORK = {
  heading: 'Selected Work by Operix',
  supportingDescription:
    'We build digital experiences and custom web solutions that help businesses grow.',
  attributionBadge: 'Developed by Operix Web Studio',
  project: {
    title: 'Murshid Platform',
    description:
      'A digital platform designed to improve the student learning experience through accessible educational resources and digital tools.',
    attributionNote:
      'Independent educational platform designed and engineered by Operix Web Studio.',
    ctaLabel: 'Explore Project',
    // Verified URL provided explicitly for Murshid Platform
    projectUrl: 'https://murshidpoly.com' as string | null,
    imageWebp: '/operix/murshid-showcase.webp',
    imageFallback: '/operix/murshid-showcase.jpg',
    imageWidth: 1440,
    imageHeight: 900,
    imageAlt:
      'Murshid Platform homepage interface engineered by Operix Web Studio',
  },
} as const;

const VALID_REASON_KEYS: ReadonlySet<string> = new Set([
  'OUTSTANDING_PAYMENT',
  'SCHEDULED_MAINTENANCE',
  'SERVICE_AGREEMENT',
  'CUSTOM',
]);

function parseEnvBoolean(value: string | undefined): boolean | undefined {
  if (value === undefined) return undefined;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'true') return true;
  if (normalized === 'false') return false;
  return undefined;
}

export function isSuspensionEnabled(): boolean {
  const envFlag = parseEnvBoolean(import.meta.env.VITE_SUSPENDED);
  return envFlag !== undefined ? envFlag : SUSPENDED;
}

export function getActiveSuspensionReasonKey(): SuspensionReasonKey {
  const envReason = import.meta.env.VITE_SUSPENSION_REASON?.trim().toUpperCase();
  if (envReason && VALID_REASON_KEYS.has(envReason)) {
    return envReason as SuspensionReasonKey;
  }
  return SUSPENSION_REASON;
}

export function getActiveSuspensionReason(): SuspensionReasonContent & {
  key: SuspensionReasonKey;
} {
  const key = getActiveSuspensionReasonKey();

  if (key === 'CUSTOM') {
    const customTitle = import.meta.env.VITE_CUSTOM_REASON_TITLE?.trim();
    const customDesc = import.meta.env.VITE_CUSTOM_REASON_DESCRIPTION?.trim();
    return {
      key,
      title: customTitle || CUSTOM_REASON.title,
      description: customDesc || CUSTOM_REASON.description,
      secondaryText: CUSTOM_REASON.secondaryText,
    };
  }

  return {
    key,
    ...SUSPENSION_REASONS[key],
  };
}

export function isPortfolioVisible(): boolean {
  const envPortfolio = parseEnvBoolean(import.meta.env.VITE_SHOW_PORTFOLIO);
  return envPortfolio !== undefined ? envPortfolio : SHOW_PORTFOLIO;
}
