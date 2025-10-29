
import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const testimonials = [
  {
    quote: "VoiceCity helped me plan my day confidently without worrying about accessibility barriers. It's a game-changer for my independence.",
    author: "Emma",
    location: "Leeds",
    avatar: "https://picsum.photos/seed/person1/100/100",
  },
  {
    quote: "A great step towards inclusive urban design. This app provides the data we need to advocate for better city planning.",
    author: "Local Council Partner",
    location: "Manchester",
    avatar: "https://picsum.photos/seed/person2/100/100",
  },
  {
    quote: "As a parent of a child with mobility needs, VoiceCity has been invaluable. We can finally explore new places together without anxiety.",
    author: "David Chen",
    location: "London",
    avatar: "https://picsum.photos/seed/person3/100/100",
  },
   {
    quote: "The AR navigation is brilliant. It guides me perfectly, and the voice prompts are clear and easy to follow. Highly recommend!",
    author: "Sarah Jones",
    location: "Birmingham",
    avatar: "https://picsum.photos/seed/person4/100/100",
  },
];

const TestimonialCard: React.FC<{ quote: string; author: string; location: string; avatar: string }> = ({ quote, author, location, avatar }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg h-full flex flex-col">
        <p className="text-gray-600 text-lg italic mb-6 flex-grow">"{quote}"</p>
        <div className="flex items-center">
            <img src={avatar} alt={`Avatar of ${author}`} className="w-16 h-16 rounded-full mr-4 border-2 border-vc-teal" />
            <div>
                <p className="font-bold text-vc-dark-green text-xl">{author}</p>
                <p className="text-gray-500">{location}</p>
            </div>
        </div>
    </div>
);

const TestimonialsPage: React.FC = () => {
  return (
    <div className="py-20 bg-vc-light-bg">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h1 className="text-5xl font-extrabold text-center mb-4 text-vc-dark-green">What Our Community Says</h1>
          <p className="text-xl text-center text-gray-600 mb-16 max-w-3xl mx-auto">
            Real stories from users and partners who are helping shape a more accessible world with VoiceCity.
          </p>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} delay={`delay-${index * 150}`}>
              <TestimonialCard {...testimonial} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;
