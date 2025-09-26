import React from "react";
import Image from "next/image";

const SubscribeCard = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Split */}
      <div className="absolute inset-0">
        <div className="h-1/2 bg-white"></div>
        <div className="h-1/2 bg-gray-900"></div>
      </div>

      <div className="px-2 sm:px-20 pt-8 relative grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col justify-center rounded-2xl bg-blue-50 p-8 md:rounded-l-2xl md:rounded-r-none">
          <span className="mb-4 w-fit rounded-full bg-yellow-300 px-4 py-1 text-sm text-black">
            Join for Latest offers
          </span>
          <h2 className="mb-4 text-xl font-bold md:text-3xl">
            Subscribe to see secret deals prices drop the moment you sign up!
          </h2>
          <div className="relative">
            <div className="h-96 overflow-hidden rounded-r-2xl md:hidden">
              <Image
                src="/home/subscribe.png"
                alt="Resort pool"
                height={100}
                width={200}
                className="object-fit h-full w-full"
              />
            </div>

            <div className="absolute bottom-4 left-3 flex w-11/12 items-center justify-between overflow-hidden rounded-full bg-white md:static">
              <input
                type="email"
                placeholder="Your Email"
                className="pl-4 w-4/6 md:w-1/2 lg:w-4/6 pr-1 text-sm outline-none  md:flex-1 lg:px-4"
              />
              <button className="w-2/6 md:w-1/2 lg:w-2/6 ml-0  rounded-full bg-black px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-800 lg:px-6">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="hidden h-96 -ml-6 overflow-hidden rounded-r-3xl md:block">
          <Image
            src="/home/subscribe.png"
            alt="Resort pool"
            height={800}
            width={800}
            className="object-fit h-full w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default SubscribeCard;
