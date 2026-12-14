import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { zodValidator } from '@tanstack/zod-adapter';
import { VerifyPage } from '@/components/blockverify/verify';
export const Route=createFileRoute('/verify')({
 validateSearch:zodValidator(z.object({id:z.string().optional()})),
 head:()=>({meta:[{title:'Verify Document · BlockVerify'},{name:'description',content:'Independently verify document registration, SHA-256 integrity, and revocation status.'},{property:'og:title',content:'Verify Document · BlockVerify'},{property:'og:description',content:'Check a document fingerprint or ID against the secure registry.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:VerifyRoute,
});
function VerifyRoute(){const search=Route.useSearch();return <VerifyPage initialId={search.id ?? ''}/>;}
