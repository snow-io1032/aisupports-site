import type { Metadata } from "next";
export const metadata: Metadata = {
  title:{absolute:"AISupports | Japanese localization and social media for Japan"},description:"We localize your product into Japanese, review it with native speakers and introduce it to Japanese audiences on social media.",openGraph:{title:"AISupports | Bring your product to Japan",locale:"en_US",url:"https://aisupports.cc/en",description:"Japanese localization, native review and social promotion for international products."},
  alternates: {canonical:"/en",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){
 return <main id="top" lang="en"><h1 style={{position:"absolute",width:1,height:1,overflow:"hidden",clipPath:"inset(50%)"}}>Japanese localization, native review and social media promotion</h1>
 <iframe title="Japanese localization services and examples" src="/ais-en-v9" style={{display:"block",width:"100%",height:"100svh",border:0}}/>
 </main>
}