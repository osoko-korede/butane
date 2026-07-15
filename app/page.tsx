import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 font-sans bg-white lg:px-20 justify-end pb-60">
      <div className="w-3/5">
        <h1 className="text-black text-3xl">
          Hi, we&apos;re Butane Studios...
        </h1>
        <h1 className="text-7xl text-black -tracking-widest font-medium">
          we help digital founders, businessmen, and startups build compelling
          websites and web applications
        </h1>
      </div>
    </div>
  );
}
