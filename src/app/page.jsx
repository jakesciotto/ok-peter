import { LottieIntro } from "@/components/lottie-intro";
import { ScrambleText } from "@/components/scramble-text";

export default function Home() {
  return (
    <>
      <LottieIntro />
      <div className="flex flex-col items-center justify-center min-h-screen px-6">
        <div className="text-center space-y-4">
          <h1 className="font-display text-7xl sm:text-9xl font-800 tracking-wider">
            <ScrambleText text="OK_PETER" />
          </h1>
          <p className="font-accent text-lg sm:text-2xl font-600 tracking-[0.3em] text-white/70">
            <ScrambleText
              text="PHOTOGRAPHY_&_BRAND_DESIGN"
              delay={0.6}
            />
          </p>
          <p className="font-accent text-lg sm:text-2xl font-600 tracking-[0.3em] text-white/70">
            <ScrambleText
              text="ART_FOR_ARTISTS"
              delay={1.2}
            />
          </p>
        </div>
      </div>
    </>
  );
}
