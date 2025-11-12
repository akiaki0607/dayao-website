"use client";

import React from 'react';

const competitorData = [
  { name: '您的品牌', score: 75, color: 'bg-blue-500' },
  { name: '竞品A', score: 60, color: 'bg-gray-300' },
  { name: '竞品B', score: 45, color: 'bg-gray-300' },
];

export const CompetitorAnalysisChart = () => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 my-2">
      <div className="space-y-3">
        {competitorData.map((item) => (
          <div key={item.name} className="grid grid-cols-4 items-center gap-2 text-sm">
            <span className="text-gray-700 font-medium col-span-1">{item.name}</span>
            <div className="col-span-3 flex items-center">
              <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                <div 
                  className={`${item.color} h-2.5 rounded-full`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
              <span className="text-gray-900 font-semibold min-w-[24px] text-right">{item.score}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

