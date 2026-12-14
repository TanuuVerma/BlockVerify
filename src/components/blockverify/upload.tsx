import { useRef, useState } from 'react';
import { UploadCloud, FileCheck2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { validateFile } from '@/lib/blockverify/integrity';
import { toast } from 'sonner';
export function FileUpload({file,onChange}:{file:File|null;onChange:(file:File|null)=>void}){
 const input=useRef<HTMLInputElement>(null);const [dragging,setDragging]=useState(false);
 function choose(f:File|undefined){if(!f)return;try{validateFile(f);onChange(f);}catch(e){toast.error(e instanceof Error?e.message:'Invalid file');}}
 return <div className={`upload-zone ${dragging?'dragging':''}`} onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);choose(e.dataTransfer.files[0]);}}><input ref={input} className="sr-only" tabIndex={-1} type="file" accept="application/pdf,image/jpeg,image/png" aria-label="Upload document" onChange={e=>{choose(e.target.files?.[0]);e.target.value='';}}/><div className="upload-symbol">{file?<FileCheck2/>:<UploadCloud/>}</div><h3>{file?file.name:'Drop your document here'}</h3><p>{file?`${(file.size/1024).toFixed(1)} KB · Ready to fingerprint`:'or choose a file from your device'}</p><div className="flex items-center gap-2"><Button type="button" variant="outline" size="sm" onClick={()=>input.current?.click()}>{file?'Replace file':'Browse files'}</Button>{file&&<Button type="button" variant="ghost" size="icon" aria-label="Remove file" title="Remove file" onClick={()=>onChange(null)}><X/></Button>}</div><small className="mt-4">PDF, JPG, JPEG, PNG · Up to 10 MB</small></div>;
}
