import Experience from "./experience/Experience";
import data from "./experience/ja.json";
import type { Metadata } from "next";
export const metadata: Metadata = {
  
  title:"北海道の中小企業にAIを導入するならAISupports｜札幌発の業務自動化支援",
  alternates: {canonical:"/",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){return <Experience lang="ja" markup={data.markup} />}
