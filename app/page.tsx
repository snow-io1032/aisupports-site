import Experience from "./experience/Experience";
import DemoVideo from "./experience/DemoVideo";
import data from "./experience/ja.json";
import type { Metadata } from "next";
export const metadata: Metadata = {
  
  title:"過払い・未収金チェック（Profit Watch）｜小売の利益漏れを無料点検 - AISupports",
  alternates: {canonical:"/",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){return <><Experience lang="ja" markup={data.markup} /><DemoVideo /></>}
