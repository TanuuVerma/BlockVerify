import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/blockverify/dashboard';
export const Route = createFileRoute('/')({
 head:()=>({meta:[{title:'Dashboard · BlockVerify'},{name:'description',content:'Your secure document registry, verification activity, and integrity overview.'},{property:'og:title',content:'BlockVerify Document Dashboard'},{property:'og:description',content:'Manage document issuance, integrity verification, and revocation.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Dashboard,
});
