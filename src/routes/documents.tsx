import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { zodValidator } from '@tanstack/zod-adapter';
import { DocumentsPage } from '@/components/blockverify/records';
export const Route=createFileRoute('/documents')({
 validateSearch:zodValidator(z.object({q:z.string().optional()})),
 head:()=>({meta:[{title:'Issued Documents · BlockVerify'},{name:'description',content:'Search and inspect documents issued from your secure workspace.'},{property:'og:title',content:'Issued Documents · BlockVerify'},{property:'og:description',content:'Review document IDs, registered fingerprints, and status.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:DocumentsRoute,
});
function DocumentsRoute(){const search=Route.useSearch();return <DocumentsPage initialSearch={search.q ?? ''}/>;}
