import Experience from "../experience/Experience";
import data from "../experience/en.json";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title:{absolute:"AISupports | Japanese localization and social media for Japan"},description:"We localize your product into Japanese, review it with native speakers and introduce it to Japanese audiences on social media.",openGraph:{title:"AISupports | Bring your product to Japan",locale:"en_US",url:"https://aisupports.cc/en",description:"Japanese localization, native review and social promotion for international products."},
  alternates: {canonical:"/en",languages:{ja:"/",en:"/en","x-default":"/"}}
};
export default function Page(){return <Experience lang="en" markup={data.markup} />}
