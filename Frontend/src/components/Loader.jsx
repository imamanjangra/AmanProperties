import { useEffect } from "react";
import API from "../service/Api";

export default function Loader({ onFinish }) {
  useEffect(() => {
    let cancelled = false;

    const startLoader = async () => {
      const minimumDisplayTime = new Promise((resolve) => {
        setTimeout(resolve, 1000);
      });

      try {
        await API.get("/users/wakeup");
      } catch (error) {
        console.log("Wakeup failed:", error);
      }

      await minimumDisplayTime;
      if (!cancelled) onFinish();
    };

    startLoader();

    return () => {
      cancelled = true;
    };
  }, [onFinish]);

  return (
    <main className="fixed inset-0 z-9999 flex items-center justify-center bg-[#f7f5ef] px-5 py-6">
      <section className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-[#e9e1d0] bg-white px-6 py-7 text-center shadow-xl sm:px-8 sm:py-9">
        <div
          aria-hidden="true"
          className="mb-5 h-1 w-12 rounded-full bg-[#D4A017]"
        />
        <div className="aspect-square w-44 max-w-[60vw] rounded-full border border-[#eee7d9] bg-[#faf9f5] p-2 shadow-sm sm:w-52">
          <img
            src="/aman proeprties logo .jpeg"
            alt="Aman Properties"
            className="h-full w-full rounded-full object-contain"
          />
        </div>
        <h1 className="mt-5 text-xl font-semibold tracking-tight text-[#26231e] sm:text-2xl">
          Find a place to call home.
        </h1>
        <p className="mt-2 max-w-xs text-sm leading-6 text-stone-500">
          Discover your next move with Aman Properties.
        </p>
        <div
          aria-hidden="true"
          className="mt-5 h-px w-14 bg-[#D4A017]"
        />
      </section>
    </main>
  );
}