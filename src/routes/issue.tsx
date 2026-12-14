import { createFileRoute } from '@tanstack/react-router';
import { IssuePage } from '@/components/blockverify/issue';
export const Route=createFileRoute('/issue')({
 head:()=>({meta:[{title:'Issue Document · BlockVerify'},{name:'description',content:'Register a digital document with a SHA-256 fingerprint and verification QR code.'},{property:'og:title',content:'Issue Document · BlockVerify'},{property:'og:description',content:'Register a digital document with a SHA-256 fingerprint and verification QR code.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:IssuePage,
});
