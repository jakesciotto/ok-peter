import { LottieIntro } from "@/components/lottie-intro";
import { ScrambleText } from "@/components/scramble-text";

export default function Home() {
  return (
    <>
      <LottieIntro />
      <div className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6">
        <div className="text-center space-y-3 sm:space-y-4">
          <h1 className="font-display text-5xl sm:text-7xl md:text-9xl font-800 tracking-wider animate-fade-in-up">
            <ScrambleText text="OK_PETER" />
          </h1>
          <p className="font-accent text-sm sm:text-lg md:text-2xl font-600 tracking-[0.15em] sm:tracking-[0.3em] text-white/70 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <ScrambleText
              text="PHOTOGRAPHY_&_DESIGN"
              delay={0.5}
            />
          </p>
          <p className="font-accent text-sm sm:text-lg md:text-2xl font-600 tracking-[0.15em] sm:tracking-[0.3em] text-white/70 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <ScrambleText
              text="ART_FOR_ARTISTS"
              delay={1}
            />
          </p>
        </div>
      </div>
    </>
  );
}
