import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

interface ScoreChartsProps {
  atsScore: number;
  formatScore: number;
  keywordScore: number;
  experienceScore: number;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export const ScoreCharts: React.FC<ScoreChartsProps> = ({
  atsScore,
  formatScore,
  keywordScore,
  experienceScore,
}) => {
  const barData = [
    { name: 'ATS', score: atsScore },
    { name: 'Format', score: formatScore },
    { name: 'Keywords', score: keywordScore },
    { name: 'Experience', score: experienceScore },
  ];

  const pieData = [
    { name: 'ATS', value: atsScore },
    { name: 'Format', value: formatScore },
    { name: 'Keywords', value: keywordScore },
    { name: 'Experience', value: experienceScore },
  ];

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded-xl shadow border">
        <h3 className="font-semibold text-gray-800 mb-4">📊 Score Breakdown</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Bar dataKey="score" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-xl shadow border">
        <h3 className="font-semibold text-gray-800 mb-4">📈 Score Distribution</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
