import {
    createRouteHandlerClient as createRouteHandler,
    createServerComponentClient as createServerComponent
} from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

// cookies() is async since Next 15, but auth-helpers reads it synchronously,
// so resolve the cookie store first and hand that over.
const resolveCookies = async () => {
    const cookieStore = await cookies();
    return (() => cookieStore) as unknown as typeof cookies;
};

export const createServerComponentClient = async () =>
    createServerComponent({ cookies: await resolveCookies() });

export const createRouteHandlerClient = async () =>
    createRouteHandler({ cookies: await resolveCookies() });
