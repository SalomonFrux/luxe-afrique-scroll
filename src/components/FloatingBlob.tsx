import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const FloatingBlob = () => {
  const blobRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!blobRef.current) return;

    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    tl.to(blobRef.current, {
      duration: 8,
      ease: "sine.inOut",
      attr: {
        d: "M432,292.5Q417,335,389.5,365.5Q362,396,325,406.5Q288,417,249.5,418Q211,419,178.5,397.5Q146,376,109,358.5Q72,341,58,297.5Q44,254,48.5,214Q53,174,72.5,140Q92,106,122,80Q152,54,192.5,48.5Q233,43,267.5,65Q302,87,342,96Q382,105,407.5,139.5Q433,174,437.5,214Q442,254,432,292.5Z",
      },
    });

    tl.to(blobRef.current, {
      duration: 7,
      ease: "sine.inOut",
      attr: {
        d: "M427.5,289Q410,328,390.5,365Q371,402,333,417Q295,432,254,432.5Q213,433,177,413.5Q141,394,120.5,360Q100,326,77,288Q54,250,58,205Q62,160,92.5,130Q123,100,159,84.5Q195,69,231,61Q267,53,300.5,71.5Q334,90,367,107.5Q400,125,413.5,162.5Q427,200,431.5,225Q436,250,427.5,289Z",
      },
    });

    tl.to(blobRef.current, {
      duration: 9,
      ease: "sine.inOut",
      attr: {
        d: "M418.5,290Q408,330,385,365Q362,400,325.5,410Q289,420,250.5,418.5Q212,417,176,406.5Q140,396,115.5,362.5Q91,329,73.5,289.5Q56,250,62,206.5Q68,163,96,131Q124,99,161,89.5Q198,80,234,64Q270,48,303,74Q336,100,369.5,116.5Q403,133,416,166.5Q429,200,428,225Q427,250,418.5,290Z",
      },
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-30">
      <svg
        viewBox="0 0 500 500"
        className="absolute -left-20 top-20 h-[600px] w-[600px] md:-left-10 md:top-10"
      >
        <defs>
          <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B25E35" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#C9A76A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0E332C" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path
          ref={blobRef}
          d="M418.5,290Q408,330,385,365Q362,400,325.5,410Q289,420,250.5,418.5Q212,417,176,406.5Q140,396,115.5,362.5Q91,329,73.5,289.5Q56,250,62,206.5Q68,163,96,131Q124,99,161,89.5Q198,80,234,64Q270,48,303,74Q336,100,369.5,116.5Q403,133,416,166.5Q429,200,428,225Q427,250,418.5,290Z"
          fill="url(#blobGradient)"
          className="blur-3xl"
        />
      </svg>
    </div>
  );
};

export default FloatingBlob;
