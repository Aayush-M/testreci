import { Utensils } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-6">
                <Utensils className="w-4 h-4" />
                <span className="text-sm font-semibold">About TasteMate AI</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Where Culinary Creativity Meets AI
              </h2>

              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  TasteMate AI bridges the gap between your pantry and endless culinary possibilities.
                  Our advanced artificial intelligence understands not just what ingredients go together,
                  but how to create meals that match your taste, dietary needs, and cooking skill level.
                </p>

                <p>
                  Whether you're a home cook looking to minimize food waste, an adventurous foodie
                  seeking new flavors, or someone planning healthy meals, TasteMate AI transforms your
                  available ingredients into inspiring recipes that bring joy to your kitchen.
                </p>
              </div>
            </div>

            <div className="flex-1">
              <div className="relative">
                <div className="w-full aspect-square bg-gradient-to-br from-emerald-200 via-amber-200 to-coral-200 rounded-3xl shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">🥗</div>
                      <div className="text-6xl mb-4">🍳</div>
                      <div className="text-6xl">🍝</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl shadow-lg transform rotate-12"></div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-coral-400 to-coral-600 rounded-2xl shadow-lg transform -rotate-12"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
