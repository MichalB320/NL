import { useState } from 'react';
export function CookieConsent({ onAccept, onDecline, forceOpen=false }) {
  const [visible,setVisible]=useState(forceOpen||sessionStorage.getItem('cookie-declined')!=='true');
  if(!visible)return null;
  function accept(){localStorage.setItem('cookie-consent','true');sessionStorage.removeItem('cookie-declined');onAccept?.();setVisible(false)}
  function decline(){localStorage.removeItem('cookie-consent');sessionStorage.setItem('cookie-declined','true');onDecline?.();setVisible(false)}
  return <aside className="nela-cookie" role="dialog" aria-label="Nastavenia súkromia"><div><h2>Chránime vaše súkromie</h2><p>Voliteľné cookies používame na zobrazenie príspevkov z Facebooku. Bez súhlasu web funguje aj naďalej.</p><details><summary>Informácie o ochrane osobných údajov</summary><p><strong>Prevádzkovateľ:</strong> NELA – Nebuď ľahostajný, sídlo Na križovatkách 18397/27A, 821 04 Bratislava – Ružinov, IČO 56 216 211.</p><p><strong>Účel:</strong> Prezentácia činnosti združenia a po udelení súhlasu zobrazenie noviniek zo sociálnej siete Facebook (Meta Platforms Ireland Ltd.). Pri použití pluginu môže Meta spracovať IP adresu a použiť cookies.</p><p><strong>Vaše práva:</strong> Prístup, oprava alebo vymazanie údajov. Kontakt: info@nebudlahostajny.sk. Súhlas je možné zmeniť v pätičke webu.</p></details></div><div className="cookie-actions"><button className="button outline" onClick={decline}>Odmietnuť</button><button className="button primary" onClick={accept}>Súhlasím</button></div></aside>
}
