import { createFileRoute } from '@tanstack/react-router';
import { RevocationsPage } from '@/components/blockverify/records';
export const Route=createFileRoute('/revocations')({
 head:()=>({meta:[{title:'Revocation Management · BlockVerify'},{name:'description',content:'Revoke issued documents with an issuer-controlled reason and audit trail.'},{property:'og:title',content:'Revocation Management · BlockVerify'},{property:'og:description',content:'Revoke issued documents with an issuer-controlled reason and audit trail.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:RevocationsPage,
});
