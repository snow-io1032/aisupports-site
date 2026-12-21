import Experience from "./experience/Experience";
import DemoVideo from "./experience/DemoVideo";
import data from "./experience/ja.json";
import type { Metadata } from "next";
export const metadata: Metadata = {
  
  title:"札幌の中小企業向け｜SNS発信から問い合わせまで - AISupports",description:"AIエージェントによる投稿案づくり、担当者による確認・公開、週次の振り返り。SNS発信から問い合わせまで、社内で運用を続けられる仕組みを一緒に作ります。",
  alternates: {canonical:"/",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){return <><Experience lang="ja" markup={data.markup} /><DemoVideo />
</>}
