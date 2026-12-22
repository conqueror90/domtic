import { Marquee } from "@/components/shadcn-space/animations/marquee";
import Image from "next/image";

type BrandList = {
  image: string;
  name: string;
};

const LogoCloudDemo = () => {
  const brandList: BrandList[] = [
    {
      image: "/assets/marques/01.png",
      name: "Brand 1",
    },
    {
      image: "/assets/marques/02.png",
      name: "Brand 2",
    },
    {
      image: "/assets/marques/03.png",
      name: "Brand 3",
    },
    {
      image: "/assets/marques/04.png",
      name: "Brand 4",
    },
    {
      image: "/assets/marques/05.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/06.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/07.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/08.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/09s.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/10.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/11.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/12.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/13.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/14.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/15.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/16.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/17.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/18.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/19.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/20.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/21.png",
      name: "Brand 5",
    },
    {
      image: "/assets/marques/22.png",
      name: "Brand 5",
    },
  ];

  return (
    <>
      <div className="lg:py-8 sm:py-6 py-6 relative overflow-hidden bg-white border-b border-b-slate-200">
        <Marquee className="[--duration:60s] p-0">
          {brandList.map((brand, index) => (
            <div key={index}>
              <Image
                src={brand.image}
                alt={brand.name}
                className="w-36 h-12 mr-6 lg:mr-20 object-contain dark:hidden"
                width={144}
                height={48}
              />
            </div>
          ))}
        </Marquee>

        {/* Left blur */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent" />

        {/* Right blur */}
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent" />
      </div>
    </>
  );
};

export default LogoCloudDemo;
