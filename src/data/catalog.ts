import { PLAYBOOKS_DOCENTES } from './playbooks-docentes';
import { PLAYBOOKS_INFRA } from './playbooks-infra';
import { PLAYBOOKS_PREUNI_AND_STEM } from './playbooks-preuni-stem';
import { PLAYBOOKS_PYMES_AND_BIENESTAR } from './playbooks-pymes-bienestar';
import type { SalesPlaybook } from './types';

export * from './types';

export const PLAYBOOKS: SalesPlaybook[] = [
  ...PLAYBOOKS_PREUNI_AND_STEM,
  ...PLAYBOOKS_DOCENTES,
  ...PLAYBOOKS_PYMES_AND_BIENESTAR,
  ...PLAYBOOKS_INFRA,
];
