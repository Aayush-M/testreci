import { Brain, Heart, BarChart3, Bookmark } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Smart Suggestions',
    description: 'AI analyzes your ingredients and recommends perfectly matched recipes from our vast database',
    color: 'from-emerald-400 to-emerald-600'
  },
  {
    icon: Heart,
    title: 'Personalized Diet Filters',
    description: 'Customize results for vegan, gluten-free, keto, and other dietary preferences',
    color: 'from-coral-400 to-coral-600'
  },
  {
    icon: BarChart3,
    title: 'Nutrition Insights',
    description: 'Get detailed nutritional information including calories, macros, and vitamins for each recipe',
    color: 'from-amber-400 to-amber-600'
  },
  {
    icon: Bookmark,
    title: 'Save Recipes',
    description: 'Bookmark your favorite dishes and build your personal collection for quick access anytime',
    color: 'from-teal-400 to-teal-600'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to discover and create amazing meals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
