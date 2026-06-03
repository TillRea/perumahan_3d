import React from 'react';

interface PlaceholderProps {
  title: string;
  description: string;
}

const PlaceholderSection: React.FC<PlaceholderProps> = ({ title, description }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 text-center shadow-sm">
          <h2 className="text-3xl font-heading font-bold text-slate-800 mb-4">{title}</h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            {description}
          </p>
          <div className="inline-block bg-amber-50 text-amber-700 border border-amber-200 px-6 py-3 rounded-full text-sm font-medium">
            🚧 Fitur akan dikembangkan pada tahap berikutnya
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlaceholderSection;
