import { createFileRoute } from '@tanstack/react-router';
import { HistoryPage } from '@/components/blockverify/records';
export const Route=createFileRoute('/history')({
 head:()=>({meta:[{title:'Verification History · BlockVerify'},{name:'description',content:'Review document verification results, hash comparisons, and timestamps.'},{property:'og:title',content:'Verification History · BlockVerify'},{property:'og:description',content:'Review document verification results, hash comparisons, and timestamps.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:HistoryPage,
});
