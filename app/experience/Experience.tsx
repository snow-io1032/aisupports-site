"use client";
import {useEffect,useRef} from "react";
import {mountExperience} from "./motion";
import "./experience.css";

export default function Experience({markup,lang}:{markup:string;lang:"ja"|"en"}){
  const root=useRef<HTMLElement>(null);
  useEffect(()=>{if(root.current)return mountExperience(root.current)},[markup]);
  // Static, repository-authored HTML only. Never interpolate form data.
  return <main lang={lang} ref={root} id="experience" dangerouslySetInnerHTML={{__html:markup}} />;
}