"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { defaults, fields, keyFor, resolveHome, type Home } from "./homeFields";

export const HomeContext = createContext<Home>(defaults);
const lookup = new Map(fields.map(f=>[f.key,f]));

export function useHomeText(home?: Home) {
  const context = useContext(HomeContext);
  const { values } = home ?? context;
  const { lang } = useLanguage();
  return (key:string) => {
    const field = lookup.get(key);
    return field ? values[keyFor(field,lang)] ?? field[lang] : "";
  };
}

export function usePublishedHome() {
  const [home,setHome] = useState(defaults);
  const [state,setState] = useState<"loading"|"ready"|"error">("loading");
  const [attempt,retry] = useState(0);
  useEffect(()=>{
    if (window.parent !== window && location.search==="?home-preview") {
      try { setHome(resolveHome(JSON.parse(sessionStorage.getItem("home-preview") || "{}"))); }
      catch { setHome(defaults); }
      return;
    }
    let active=true;
    let stop: (()=>void) | undefined;
    const fail=()=>{if(active)setState("error");};
    const timeout=setTimeout(fail,12000);
    // The defaults are already on screen: fetch the published copy once the page is idle.
    const idle = (run: () => void) => "requestIdleCallback" in window
      ? requestIdleCallback(run, { timeout: 2500 }) : setTimeout(run, 400);
    idle(() => Promise.all([import("firebase/firestore"), import("@/firebase-db")]).then(([{doc,onSnapshot},{db}])=>{
      if (!active) return;
      stop=onSnapshot(doc(db,"categories","home-content"),{includeMetadataChanges:true},snap=>{
        if (!active || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
        clearTimeout(timeout);
        setHome(resolveHome(snap.data()));
        setState("ready");
      },fail);
    }).catch(fail));
    return ()=>{active=false; clearTimeout(timeout); stop?.();};
  },[attempt]);
  return {home,state,reload:()=>{setState("loading");retry(n=>n+1);}};
}
