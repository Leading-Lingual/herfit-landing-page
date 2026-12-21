import Image from "next/image";
import { PillarIcon } from "./icons";
import SectionHeading from "./SectionHeading";
import { appFeatures, appTiles } from "@/data/content";
import Her from "../../public/images/image-of-a-woman.jpg";

// export default function AppPreview() {

//   return (
//     <section id="about" className="bg-white py-16 md:py-24">
//       <div className="mx-auto grid max-w-350 grid-cols-1 gap-5 px-6 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_.95fr]">

//         {/* LEFT: Large feature card */}
//         <div className="relative flex min-h-140 flex-col overflow-hidden rounded-[26px] bg-[#f4f6fa] p-7 md:p-9">
//           <div className="relative z-10">
//             <SectionHeading
//               isDark
//               eyebrow="Inside the app"
//               title="A home that knows how you're feeling today."
//               subtitle="Your personalised HerFit space brings tools, support and resources for your health, safety, career and financial goals together."
//             />
//           </div>

//           <div className="relative z-10 mt-10 space-y-5">
//             {appFeatures.map((feature, index) => (
//               <div key={feature.title} className="flex items-start gap-3">
//                 <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-[#744477] shadow-sm">
//                   {index + 1}
//                 </span>

//                 <div>
//                   <h3 className="text-sm font-semibold text-[#292333]">
//                     {feature.title}
//                   </h3>
//                   <p className="mt-1 text-xs leading-relaxed text-[#85818d]">
//                     {feature.text}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="pointer-events-none absolute -bottom-20 -left-16 size-64 rounded-full bg-[#e9d6f1] opacity-80" />
//           <div className="pointer-events-none absolute -bottom-28 -left-5 size-48 rounded-full border-[24px] border-[#f5d85c] opacity-70" />
//         </div>

//         {/* MIDDLE: Two vertically stacked cards */}
//         <div className="grid min-h-140 grid-rows-2 gap-5">
//           <div className="flex flex-col justify-between rounded-[26px] bg-[#f4f6fa] p-7 md:p-8">
//             <div>
//               <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#96739c]">
//                 Your wellbeing, reimagined
//               </span>

//               <h3 className="mt-4 max-w-65 text-2xl font-bold leading-tight tracking-tight text-[#28243a] md:text-[27px]">
//                 More than tracking.
//                 <span className="block text-[#8792a8]">
//                   A better way to thrive.
//                 </span>
//               </h3>
//             </div>

//             <p className="max-w-75 text-sm leading-relaxed text-[#7d8495]">
//               From understanding your health to discovering new opportunities,
//               find the guidance and resources you need to make every day count.
//             </p>
//           </div>

//           <div className="relative flex flex-col justify-between overflow-hidden rounded-[26px] bg-[#f4eafa] max-h-72">
//             <div className="relative z-10">
//              <Image alt="img" src={Her} className="w-full h-full"/>
//             </div>

//             <div className="pointer-events-none absolute -bottom-20 -right-12 size-56 rounded-full bg-[#e6c5ef]" />
//             <div className="pointer-events-none absolute -bottom-16 -right-5 size-36 rounded-full border-[18px] border-[#f2d64f]" />
//           </div>
//         </div>

//         {/* RIGHT: One large vertically stretched card */}
//         <div className="relative flex min-h-140 flex-col overflow-hidden rounded-[26px] bg-[#f4f6fa] p-7 md:p-8">
//           <div className="relative z-10">
//             <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#96739c]">
//               The HerFit experience
//             </span>

//             <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#292333]">
//               Every part of your journey matters.
//             </h3>

//             <p className="mt-3 text-sm leading-relaxed text-[#85818d]">
//               Explore the different ways HerFit supports you, wherever life
//               takes you.
//             </p>
//           </div>

//           <div className="relative z-10 mt-8 grid grid-cols-2 gap-3">
//             { pillars.map(
//               (tile, index) => (
//                 <div
//                   key={tile.title}
//                   className={`flex min-h-36 flex-col justify-between rounded-2xl p-4 ${
//                     index % 3 === 0
//                       ? "bg-[#e9d8ef]"
//                       : index % 3 === 1
//                         ? "bg-[#e2edf0]"
//                         : "bg-[#f5e9d7]"
//                   }`}
//                 >
//                   <span className="text-xl text-[#744477]">
//                     <PillarIcon id={tile.id}/>
//                   </span>

//                   <div>
//                     <h4 className="text-sm font-semibold text-[#382d3d]">
//                       {tile.title}
//                     </h4>
//                     <p className="mt-1 text-[11px] leading-relaxed text-[#827788]">
//                       {tile.text}
//                     </p>
//                   </div>
//                 </div>
//               )
//             )}
//           </div>

//           <div className="pointer-events-none absolute -bottom-24 -right-20 size-64 rounded-full border-[30px] border-[#e9d6ef] opacity-70" />
//         </div>
//       </div>
//     </section>
//   );
// }

export default function AppPreview() {
  return (
    <section id="app" className="py-16 md:py-22">
      <div className="mx-auto grid max-w-280 items-center gap-14 px-6">
        <div>
          <SectionHeading
            isDark
            eyebrow="Inside the app"
            title="A home that knows how you’re feeling today."
            subtitle="Your personalised HerFit space brings tools, support and resources for your health, safety, career and financial goals together."
          />

          <ul className="mt-7 grid gap-4">
            {appFeatures.map((feature, index) => (
              <li key={feature.title} className="flex items-start gap-3.5">
                <span className="mt-0.5 grid size-6.5 flex-none place-items-center rounded-full bg-btn text-[13px] font-bold text-bg">
                  {index + 1}
                </span>

                <div>
                  <b className="block text-base text-bg">{feature.title}</b>
                  <span className="text-[14.5px] text-[#96739c]">{feature.text}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div className="col-span-2 rounded-[18px] bg-band p-4.5 text-white">
            <b className="block text-[15px]">Your personalised HerFit space</b>
            <span className="text-[13px] text-white/80">
              Tools, support and resources for your health, safety, career and
              financial goals.
            </span>
          </div>

          {/* {appTiles.map((tile) => (
            <div
              key={tile.title}
              className="rounded-[18px] border border-line bg-card p-4.5"
            >
              <b className="mb-0.5 block text-[15px]">{tile.title}</b>
              <span className="text-[13px] text-mut">{tile.text}</span>
            </div>
          ))} */}
        </div>
      </div>
    </section>
  );
}
