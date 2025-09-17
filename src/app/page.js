
import BodyMain1 from "@/components/bodyMain1"
import BodyMain2 from "@/components/bodyMain2"
import BodyMain3 from "@/components/bodyMain3"
import BodyMain4 from "@/components/bodymain4"
import Link from "next/link"

export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      <BodyMain1/>
      <BodyMain2/>
      <BodyMain3/>
      <BodyMain4/>
      <h4 className="text-5xl ml-5 font-bold">Check our <Link href="/process-and-tech"><button className="bg-secondary-color text-white px-4 py-2 rounded-2xl mt-6">Process</button></Link></h4>
      
    </div>
  );
}
