import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Home Cook',
    content: 'TasteMate AI has completely changed how I cook! I used to waste so much food, but now I can create amazing meals with whatever I have on hand.',
    avatar: '👩‍🍳',
    rating: 5
  },
  {
    name: 'Marcus Chen',
    role: 'Fitness Enthusiast',
    content: 'The nutrition insights and diet filters are incredible. I can easily find high-protein, low-carb recipes that fit my meal plan perfectly.',
    avatar: '🏃‍♂️',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Busy Parent',
    content: 'As a mom of three, finding quick recipes with limited ingredients was always stressful. This app makes dinner planning so much easier!',
    avatar: '👨‍👩‍👧‍👦',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Loved by Home Cooks
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied users discovering new recipes every day
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-200 to-coral-200 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
