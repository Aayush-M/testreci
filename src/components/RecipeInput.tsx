import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function RecipeInput() {
  const [ingredients, setIngredients] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!ingredients.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert('Recipe generation will be connected to your Spring Boot backend API!');
    }, 1500);
  };

  return (
    <section id="recipe-input" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What's in Your Kitchen?
            </h2>
            <p className="text-lg text-gray-600">
              List your ingredients and let AI work its magic
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-3xl shadow-xl p-8 md:p-12">
            <div className="space-y-6">
              <div>
                <label htmlFor="ingredients" className="block text-sm font-semibold text-gray-700 mb-3">
                  Your Ingredients
                </label>
                <textarea
                  id="ingredients"
                  value={ingredients}
                  onChange={(e) => setIngredients(e.target.value)}
                  placeholder="e.g., chicken breast, tomatoes, garlic, basil, olive oil..."
                  className="w-full px-6 py-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-300 resize-none text-gray-800 placeholder-gray-400"
                  rows={5}
                />
              </div>

              <button
                onClick={handleGenerate}
                disabled={!ingredients.trim() || isGenerating}
                className="w-full px-8 py-5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 text-lg"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-6 h-6" />
                    Generate Recipe
                  </>
                )}
              </button>

              <p className="text-sm text-gray-500 text-center">
                Backend API integration placeholder - Ready for Spring Boot connection
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
