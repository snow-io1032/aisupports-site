import Experience from "./experience/Experience";
import DemoVideo from "./experience/DemoVideo";
import data from "./experience/ja.json";
import type { Metadata } from "next";
export const metadata: Metadata = {
  
  title:"札幌・北海道の中小企業向けFDM｜マーケティング部門のAI化 - AISupports",description:"札幌・北海道の中小企業向けFDM。戦略立案からAIエージェント実装・業務の組み直し・社内定着まで現場に入って担います。",
  alternates: {canonical:"/",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){return <><Experience lang="ja" markup={data.markup} /><DemoVideo /></>}
