'use client';

import { Star } from 'lucide-react';

export default function RatingAndReviews() {
  const ratingDistribution = [
    { stars: 5, count: 0 },
    { stars: 4, count: 0 },
    { stars: 3, count: 0 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ];

  return (
    <div className="bg-white border border-gray-100 p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-bold text-secondary mb-8">
        Customer Appreciation
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12 items-center">
        {/* Overall Rating */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-8 bg-cream border border-orange-50">
          <div className="text-5xl font-bold text-secondary mb-2">0.0</div>
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className="text-gray-200" />
            ))}
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">0 Handcrafted Reviews</span>
        </div>

        {/* Rating Distribution */}
        <div className="md:col-span-8 space-y-4">
          {ratingDistribution.map((item) => (
            <div key={item.stars} className="flex items-center gap-4">
              <div className="flex gap-0.5 w-[80px]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < item.stars ? 'fill-primary text-primary' : 'text-gray-200'}
                  />
                ))}
              </div>
              <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '0%' }} />
              </div>
              <span className="text-[10px] font-bold text-gray-400 w-8">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Filters and Message */}
      <div className="border-t border-gray-100 pt-12 text-center">
        <div className="max-w-xs mx-auto">
          <p className="text-gray-400 text-sm italic mb-6">No reviews have been shared for this piece yet.</p>
          <button className="w-full py-3 border-2 border-secondary text-secondary font-black text-[10px] uppercase tracking-[0.2em] hover:bg-secondary hover:text-white transition-all cursor-pointer">
            Be the First to Review
          </button>
        </div>
      </div>
    </div>
  );
}
