import { useState } from "react";
import { X } from "lucide-react";

interface Baby {
  name: string;
  imageUrl: string;
  caption: string;
}

const babies: Baby[] = [
  {
    name: "Adam",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663262915155/h22z8rRXGNZXcvxNEFncsL/baby_adam_8c760147.png",
    caption: "If his name is Adam... maybe he'll look like this 😄"
  },
  {
    name: "Youssef",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663262915155/h22z8rRXGNZXcvxNEFncsL/baby_youssef_e1954cb4.png",
    caption: "If his name is Youssef... maybe he'll look like this 😄"
  },
  {
    name: "Omar Jr",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663262915155/h22z8rRXGNZXcvxNEFncsL/baby_omar_jr_c86d816a.png",
    caption: "If his name is Omar Jr... maybe he'll look like this 😄"
  },
  {
    name: "Zayn",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663262915155/h22z8rRXGNZXcvxNEFncsL/baby_zayn_4d5840a9.png",
    caption: "If his name is Zayn... maybe he'll look like this 😄"
  },
  {
    name: "Leo",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663262915155/h22z8rRXGNZXcvxNEFncsL/baby_leo_0985a334.png",
    caption: "If his name is Leo... maybe he'll look like this 😄"
  },
  {
    name: "Amir",
    imageUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663262915155/h22z8rRXGNZXcvxNEFncsL/baby_amir_ba0ec187.png",
    caption: "If his name is Amir... maybe he'll look like this 😄"
  }
];

export default function Home() {
  const [selectedBaby, setSelectedBaby] = useState<Baby | null>(null);
  const [bubblePositions] = useState(() => {
    return babies.map((_, index) => ({
      left: Math.random() * 80 + 10,
      top: Math.random() * 70 + 10,
      delay: index * 0.1,
      duration: 4 + Math.random() * 2,
      slowDuration: 5 + Math.random() * 2
    }));
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-50 to-blue-100 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      {/* Header */}
      <div className="relative z-10 pt-8 md:pt-12 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-2">
          Baby Boy Name Ideas
        </h1>
        <p className="text-lg md:text-xl text-blue-700 mb-1">
          for <span className="font-semibold">Sham & Omar</span> 💙
        </p>
        <p className="text-sm md:text-base text-blue-600 max-w-2xl mx-auto px-4">
          Click a name to see a fun guess of how your baby might look 😄
        </p>
      </div>

      {/* Floating Bubbles Container */}
      <div className="relative z-20 w-full h-screen flex items-center justify-center">
        <div className="relative w-full h-full max-w-6xl mx-auto">
          {babies.map((baby, index) => {
            const pos = bubblePositions[index];
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={baby.name}
                className="absolute cursor-pointer group"
                style={{
                  left: `${pos.left}%`,
                  top: `${pos.top}%`,
                  transform: "translate(-50%, -50%)",
                  animation: isEven 
                    ? `float ${pos.duration}s ease-in-out infinite`
                    : `float-slow ${pos.slowDuration}s ease-in-out infinite`,
                  animationDelay: `${pos.delay}s`
                }}
              >
                <button
                  onClick={() => setSelectedBaby(baby)}
                  className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-blue-300 to-blue-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group-hover:animate-pulse"
                  style={{
                    boxShadow: "0 0 20px rgba(200, 230, 245, 0.3), 0 8px 16px rgba(0, 0, 0, 0.1)"
                  }}
                >
                  {/* Bubble gradient overlay */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
                  
                  {/* Name text */}
                  <span className="relative text-lg md:text-2xl font-bold text-blue-900 text-center px-2">
                    {baby.name}
                  </span>

                  {/* Hover effect ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-110"></div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      {selectedBaby && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Close button */}
            <button
              onClick={() => setSelectedBaby(null)}
              className="absolute top-4 right-4 z-10 p-2 hover:bg-blue-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-blue-900" />
            </button>

            {/* Baby image */}
            <div className="relative w-full h-80 overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50">
              <img
                src={selectedBaby.imageUrl}
                alt={selectedBaby.name}
                className="w-full h-full object-cover"
              />
              {/* Image overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
            </div>

            {/* Content */}
            <div className="p-8 text-center">
              <h2 className="text-4xl font-bold text-blue-900 mb-4">
                {selectedBaby.name}
              </h2>
              <p className="text-lg text-blue-700 mb-6 leading-relaxed">
                {selectedBaby.caption}
              </p>
              
              {/* Decorative elements */}
              <div className="flex justify-center gap-2 mb-6">
                <span className="text-2xl">💙</span>
                <span className="text-2xl">👶</span>
                <span className="text-2xl">💙</span>
              </div>

              <button
                onClick={() => setSelectedBaby(null)}
                className="w-full bg-gradient-to-r from-blue-400 to-blue-300 hover:from-blue-500 hover:to-blue-400 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                Explore More Names
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer message */}
      <div className="fixed bottom-6 left-0 right-0 text-center z-10">
        <p className="text-sm md:text-base text-blue-700 font-medium">
          ✨ Made with love for Sham & Omar ✨
        </p>
      </div>
    </div>
  );
}
