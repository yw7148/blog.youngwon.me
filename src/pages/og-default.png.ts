import type { APIRoute } from 'astro';
import { SITE } from '../lib/site';

export const GET: APIRoute = ({ redirect }) => redirect(SITE.ogDefaultImage, 307);
export const HEAD = GET;
