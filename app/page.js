import Image from "next/image";
import Data from "./Components/data";

export default function Home() {
  return (
    <div className="flex items-center justify-items-center gap-16 sm:p-20">
     <h1>Hey</h1>
       <Data/> 
    </div>
  );
}
