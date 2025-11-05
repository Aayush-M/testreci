import { Package, Sparkles, UtensilsCrossed } from 'lucide-react';

const steps = [
  {
    icon: Package,
    title: 'Enter Ingredients',
    description: 'Simply type in what you have in your kitchen',
    color: 'from-emerald-400 to-emerald-600',
    stepNumber: '01'
  },
  {
    icon: Sparkles,
    title: 'AI Magic',
    description: 'Our AI analyzes and matches perfect recipes',
    color: 'from-amber-400 to-amber-600',
    stepNumber: '02'
  },
  {
    icon: UtensilsCrossed,
    title: 'Cook & Enjoy',
    description: 'Follow the recipe and create delicious meals',
    color: 'from-coral-400 to-coral-600',
    stepNumber: '03'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From ingredients to incredible meals in three simple steps
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 relative">
            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-emerald-300 via-amber-300 to-coral-300 -z-10"></div>

            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className={`w-32 h-32 bg-gradient-to-br ${step.color} rounded-3xl shadow-xl flex items-center justify-center transform hover:scale-110 transition-all duration-300`}>
                      <step.icon className="w-16 h-16 text-white" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-gray-50">
                      <span className="text-lg font-bold text-gray-800">{step.stepNumber}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 -right-2 text-amber-400 text-4xl z-10">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
