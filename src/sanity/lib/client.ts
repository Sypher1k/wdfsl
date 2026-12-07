import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from '../env';

// null until NEXT_PUBLIC_SANITY_PROJECT_ID is set; the newsroom then shows its empty state.
export const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: true }) : null;
