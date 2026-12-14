import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { registryOptions, type RegistryData } from '@/lib/blockverify/data';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { lovable } from '@/integrations/lovable';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { toast } from 'sonner';
import { PasswordField } from './password-field';
const empty = { documents:[], logs:[], revocations:[], institution:'' };
const Context=createContext<{
 user:User|null; loading:boolean; openAuth:()=>void; data:RegistryData; refresh:()=>Promise<void>; signOut:()=>Promise<void>; dataLoading:boolean; error:string|null;
} | null>(null);
export function usePlatform() { const value=useContext(Context); if(!value) throw new Error('Platform provider missing'); return value; }
export function PlatformProvider({children}:{children:ReactNode}) {
 const [user,setUser]=useState<User|null>(null); const [loading,setLoading]=useState(true); const [open,setOpen]=useState(false); const [signup,setSignup]=useState(false); const [busy,setBusy]=useState(false); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [notice,setNotice]=useState('');
 const queryClient=useQueryClient();
 useEffect(()=> {
   let mounted=true;
   const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=> {
     if(event==='INITIAL_SESSION'||event==='SIGNED_IN'||event==='SIGNED_OUT'||event==='USER_UPDATED') {
       setUser(session?.user ?? null); setLoading(false);
       if(event==='SIGNED_IN') {setOpen(false); void queryClient.invalidateQueries({queryKey:['registry']});}
       if(event==='SIGNED_OUT') queryClient.clear();
     }
   });
   void supabase.auth.getUser().then(({data})=>{if(mounted){setUser(data.user);setLoading(false);}});
   return ()=>{mounted=false;subscription.unsubscribe();};
 },[queryClient]);
 const query=useQuery({...registryOptions(user?.id ?? ''),enabled:!!user});
 async function refresh(){ await queryClient.invalidateQueries({queryKey:['registry']}); }
 async function signOut(){await queryClient.cancelQueries();queryClient.clear();const {error}=await supabase.auth.signOut();if(error) toast.error(error.message);}
 async function submit(e:React.FormEvent) {e.preventDefault();setBusy(true);setNotice('');try{
   const result=signup ? await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin}}) : await supabase.auth.signInWithPassword({email,password});
   if(result.error) throw result.error;
   if(signup && !result.data.session) setNotice('Check your email to confirm your account before signing in.');
 }catch(e){setNotice(e instanceof Error?e.message:'Unable to sign in.');}finally{setBusy(false);}}
 async function social(provider:'google'|'lovable') {setBusy(true);const result=await lovable.auth.signInWithOAuth(provider,{redirect_uri:window.location.origin});if(result.error) setNotice(result.error.message);setBusy(false);}
 return <Context.Provider value={{user,loading,openAuth:()=>{setNotice('');setOpen(true);},data:query.data ?? empty,refresh,signOut,dataLoading:query.isFetching,error:query.error?.message ?? null}}>{children}<Dialog open={open} onOpenChange={setOpen}><DialogContent className="auth-dialog"><DialogHeader><div className="brand-mark auth-mark">B</div><DialogTitle>{signup?'Create your issuer account':'Welcome to BlockVerify'}</DialogTitle><DialogDescription>{signup?'Register documents under your issuing account.':'Sign in to your secure document workspace.'}</DialogDescription></DialogHeader><form onSubmit={submit} className="form-stack"><label>Email address<Input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Personal or educational email"/></label><PasswordField password={password} onChange={setPassword} signup={signup} email={email}/>{notice&&<p className="form-notice" role="status">{notice}</p>}<Button type="submit" disabled={busy}>{busy?'Please wait…':signup?'Create account':'Sign in'}</Button></form><div className="auth-divider">or</div><Button variant="outline" onClick={()=>social('google')} disabled={busy}><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button><Button variant="outline" onClick={()=>social('lovable')} disabled={busy}><LovableMark/>Continue with Lovable</Button><Button variant="link" onClick={()=>{setSignup(!signup);setNotice('');}}>{signup?'Already have an account? Sign in':'New here? Create an account'}</Button></DialogContent></Dialog></Context.Provider>;
}
