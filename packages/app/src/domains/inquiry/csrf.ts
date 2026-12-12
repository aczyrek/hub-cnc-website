import { cookies } from 'next/headers';

export const cookieName = '__Host-hub-inquiry';
export async function inquiryToken() {
  return (await cookies()).get(cookieName)?.value;
}
