import { useState, useEffect, lazy, Suspense } from 'react';
import { PublicSite } from './PublicSite.jsx';
const AdminPage = lazy(() => import('./Admin.jsx').then(m => ({ default: m.AdminPage })));
export default function App() {
  const [hash,setHash]=useState(window.location.hash);
  useEffect(()=>{const onChange=()=>setHash(window.location.hash);window.addEventListener('hashchange',onChange);return()=>window.removeEventListener('hashchange',onChange)},[]);
  if(hash.startsWith('#/admin')) return <Suspense fallback={<div className="p-8">Načítavam administráciu…</div>}><AdminPage /></Suspense>;
  return <PublicSite />;
}
