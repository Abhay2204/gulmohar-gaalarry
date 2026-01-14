import React from 'react';

const SkeletonLoader: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white p-8 flex flex-col space-y-12">
      {/* Header Skeleton */}
      <div className="flex justify-between items-center mb-8">
        <div className="w-32 h-8 bg-gray-200 rounded animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:1000px_100%]"></div>
        <div className="hidden md:flex space-x-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-20 h-4 bg-gray-200 rounded animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:1000px_100%]"></div>
          ))}
        </div>
        <div className="flex space-x-4">
          <div className="w-8 h-8 rounded-full bg-gray-200 animate-shimmer"></div>
          <div className="w-8 h-8 rounded-full bg-gray-200 animate-shimmer"></div>
        </div>
      </div>

      {/* Hero Text Skeleton */}
      <div className="flex flex-col items-center space-y-6 mt-12">
        <div className="w-3/4 h-16 bg-gray-200 rounded-lg animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:1000px_100%]"></div>
        <div className="w-1/2 h-16 bg-gray-200 rounded-lg animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:1000px_100%] delay-75"></div>
        
        {/* Fan Cards Skeleton */}
        <div className="relative h-64 w-full flex justify-center items-end mt-12">
           <div className="absolute w-48 h-64 bg-gray-200 rounded-xl border-4 border-white shadow-lg transform -rotate-12 translate-y-4 animate-pulse"></div>
           <div className="absolute w-48 h-64 bg-gray-300 rounded-xl border-4 border-white shadow-lg transform -rotate-6 translate-y-2 animate-pulse"></div>
           <div className="absolute w-48 h-64 bg-gray-200 rounded-xl border-4 border-white shadow-lg transform rotate-0 z-10 animate-pulse"></div>
           <div className="absolute w-48 h-64 bg-gray-300 rounded-xl border-4 border-white shadow-lg transform rotate-6 translate-y-2 animate-pulse"></div>
           <div className="absolute w-48 h-64 bg-gray-200 rounded-xl border-4 border-white shadow-lg transform rotate-12 translate-y-4 animate-pulse"></div>
        </div>
        
        <div className="w-full max-w-md flex flex-col items-center mt-12 space-y-4">
             <div className="w-full h-4 bg-gray-200 rounded animate-shimmer"></div>
             <div className="w-2/3 h-4 bg-gray-200 rounded animate-shimmer"></div>
             <div className="w-40 h-12 rounded-full bg-gray-800 mt-6 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader;