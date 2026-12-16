import { countries, languageNames } from "@/lib/leadMarkets";

export default function MarketChoices(){
  return <>
    <datalist id="crm-countries">{countries.map(name=><option key={name} value={name}/>)}</datalist>
    <datalist id="crm-languages">{languageNames.map(name=><option key={name} value={name}/>)}</datalist>
  </>;
}
