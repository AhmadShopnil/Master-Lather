// "use client";

// import React from "react";
// import Image from "next/image";
// import Link from "next/link";

// export default function CollectionMasonry({ data }) {
//     const sections = data || [];

//     return (
//         <section className=" bg-white">
//             <div className="">
//                 <div className="grid grid-cols-12 auto-rows-min gap-2 lg:gap-2">
//                     {sections.map((section, idx) => (
//                         <Link
//                             key={idx}
//                             href={section.link}
//                             className={`relative group overflow-hidden bg-gray-100 rounded-sm shadow-md flex flex-col ${section.grid}`}
//                         >
//                             <div className="relative flex-1 w-full h-full overflow-hidden">
//                                 <Image
//                                     src={section.image}
//                                     alt={section.title}
//                                     fill
//                                     className="object-cover group-hover:scale-110 transition-transform duration-[8s] ease-out shadow-inner"
//                                 />
//                             </div>
                               
//                                 <h3 className={` absolute top-6 left-4 text-white font-black tracking-[0.2em] 
//                                     text-secondary uppercase leading-none text-lg md:text-xl lg:text-2xl`}>
//                                     {section.title}
//                                 </h3>
                           
//                             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-1000 pointer-events-none"></div>

                         
//                         </Link>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }
