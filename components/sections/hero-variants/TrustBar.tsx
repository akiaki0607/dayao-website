"use client";

import React from 'react';
import Image from 'next/image';
import { clients } from '@/lib/clients';

const TrustBar: React.FC = () => {
  return (
    <div className="py-10 bg-slate-50 border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider mb-8">
            我们的客户
        </p>

        {/* Marquee Container */}
        <div className="relative w-full overflow-hidden mask-linear-fade">
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 30s linear infinite;
            }
            .mask-linear-fade {
              mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
            }
          `}} />

          <div className="flex w-max animate-marquee items-center">
             {/* Original Set */}
             <div className="flex gap-16 items-center px-8">
                {clients.map((client) => (
                  <div
                    key={`original-${client.id}`}
                    className="relative h-12 w-28 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 flex-shrink-0"
                  >
                    <Image
                      src={client.image}
                      alt={client.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
             </div>
             {/* Duplicate Set for Seamless Loop */}
             <div className="flex gap-16 items-center px-8">
                {clients.map((client) => (
                  <div
                    key={`duplicate-${client.id}`}
                    className="relative h-12 w-28 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 flex-shrink-0"
                  >
                    <Image
                      src={client.image}
                      alt={client.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
