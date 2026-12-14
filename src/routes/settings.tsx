import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/components/blockverify/settings';
export const Route=createFileRoute('/settings')({
 head:()=>({meta:[{title:'Settings · BlockVerify'},{name:'description',content:'Manage issuer details and review document security and blockchain demo integration.'},{property:'og:title',content:'Settings · BlockVerify'},{property:'og:description',content:'Manage issuer details and review document security and blockchain demo integration.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:SettingsPage,
});
