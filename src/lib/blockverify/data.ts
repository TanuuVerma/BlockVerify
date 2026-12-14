import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
export type DocumentRecord = Tables<'documents'>;
export type VerificationLog = Tables<'verification_logs'>;
export type RegistryData = { documents:DocumentRecord[]; logs:VerificationLog[]; revocations:Tables<'revocations'>[]; institution:string };
async function allRows<T>(load: (start:number,end:number)=>PromiseLike<{data:T[] | null; error:{message:string}|null}>) {
  const rows:T[]=[];
  for(let start=0;;start+=500) { const {data,error}=await load(start,start+499); if(error) throw new Error(error.message); rows.push(...(data ?? [])); if((data?.length ?? 0)<500) return rows; }
}
export const registryOptions = (userId:string) => queryOptions({
  queryKey:['registry',userId], staleTime:30_000,
  queryFn:async()=> {
    const [documents,logs,revocations,issuer] = await Promise.all([
      allRows<DocumentRecord>((a,b)=>supabase.from('documents').select('*').eq('owner_id',userId).order('created_at',{ascending:false}).range(a,b)),
      allRows<VerificationLog>((a,b)=>supabase.from('verification_logs').select('*').order('created_at',{ascending:false}).range(a,b)),
      supabase.from('revocations').select('*').order('created_at',{ascending:false}),
      supabase.from('issuers').select('*').eq('user_id',userId).maybeSingle(),
    ]);
    if(revocations.error) throw new Error(revocations.error.message); if(issuer.error) throw new Error(issuer.error.message);
    return {documents, logs, revocations:revocations.data ?? [], institution:issuer.data?.institution ?? ''};
  }
});
