
import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {slides} from '../data/siteData'

const NotFound = () => {
  return (
    <main className="min-h-screen bg-[#F4F3ED] text-[#293B30] flex flex-col">

      {/* Main Content */}
      <section className="flex-1 px-6 md:px-12 py-12 flex items-center justify-center">

        <div className="max-w-5xl w-full">

          {/* Content */}
          <div className="flex justify-center items-center gap-12 md:gap-20">

            {/* Left */}
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#87917C] mb-5">
                A little unexpected detour
              </p>

              <h1 className="font-serif text-[130px] md:text-[170px] leading-[0.85] text-[#34483B]">
                404
              </h1>

              <h2 className="font-serif text-3xl md:text-4xl leading-tight mt-9">
                This page has
                <br />
                <span className="italic text-[#7E8D77]">
                  wandered away.
                </span>
              </h2>

              <p className="text-sm leading-7 text-[#858779] max-w-md mt-6">
                It seems the place you're looking for
                isn't here anymore. Perhaps it's time
                to take a different path and find your
                way back to our little world.
              </p>

              <Link
                to="/"
                className="button button-dark account-cta"
              >
                <ArrowLeft size={15} />
                Return Home
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default NotFound;
