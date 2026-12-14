import { describe,it,expect } from 'vitest';
import { integrityResult, validateFile, MAX_FILE_SIZE } from '@/lib/blockverify/integrity';
const record={hash:'a'.repeat(64),status:'active'};
describe('Document integrity rules',()=>{
 it('verifies a matching registered original',()=>expect(integrityResult(record,'a'.repeat(64))).toBe('VERIFIED'));
 it('detects a modified file against the registered ID',()=>expect(integrityResult(record,'b'.repeat(64))).toBe('ALTERED'));
 it('does not successfully verify a revoked document even with a matching hash',()=>expect(integrityResult({...record,status:'revoked'},'a'.repeat(64))).toBe('REVOKED'));
 it('returns unregistered if no record exists',()=>expect(integrityResult(null,'a'.repeat(64))).toBe('UNREGISTERED'));
 it('allows PDF uploads',()=>expect(()=>validateFile({type:'application/pdf',size:100})).not.toThrow());
 it('allows JPG and JPEG uploads',()=>expect(()=>validateFile({type:'image/jpeg',size:100})).not.toThrow());
 it('allows PNG uploads',()=>expect(()=>validateFile({type:'image/png',size:100})).not.toThrow());
 it('rejects other file types',()=>expect(()=>validateFile({type:'text/plain',size:100})).toThrow());
 it('limits uploads to 10 MB',()=>{expect(MAX_FILE_SIZE).toBe(10485760);expect(()=>validateFile({type:'application/pdf',size:10485761})).toThrow();});
});
