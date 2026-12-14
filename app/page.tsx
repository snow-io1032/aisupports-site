import type { Metadata } from "next";
export const metadata: Metadata = {
  
  alternates: {canonical:"/",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){
 return <main id="top" lang="ja"><h1 style={{position:"absolute",width:1,height:1,overflow:"hidden",clipPath:"inset(50%)"}}>AIの進化を、働く人の力に。札幌・北海道のAI導入支援</h1>
 <iframe title="AI活用例・企業URL診断・業種別サンプル" src="/ais-jp-v9" style={{display:"block",width:"100%",height:"100svh",border:0}}/>
 </main>
}