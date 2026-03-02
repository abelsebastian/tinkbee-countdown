import { Component } from "@/components/ui/testimonial";
import type { Testimonial } from "@/components/ui/testimonial";
import './Testimonials.css';

const testimonials: Testimonial[] = [
  {
    quote: "Tinkbee transformed how I approach building projects. The micro-challenges pushed me to actually ship instead of just learning.",
    name: "Priya Sharma",
    designation: "CS Student, IIT Delhi",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop",
  },
  {
    quote: "Finally, a platform that gets it. Less theory, more building. The execution sprints are exactly what student developers need.",
    name: "Arjun Patel",
    designation: "Engineering Student",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
  },
  {
    quote: "The builder community here is different. Everyone's focused on shipping real projects, not just collecting certificates.",
    name: "Ananya Reddy",
    designation: "Full Stack Developer",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=500&fit=crop",
  },
  {
    quote: "Tinkbee helped me go from tutorial hell to building actual products. The demo culture keeps you accountable.",
    name: "Rohan Kumar",
    designation: "Startup Founder",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop",
  },
  {
    quote: "Best decision I made was joining early. The challenges are practical and the community pushes you to keep building.",
    name: "Meera Singh",
    designation: "Product Designer",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop",
  },
];

const Testimonials = () => {
  return (
    <section id="community" className="testimonials bg-background relative">
      <div className="container z-10 mx-auto">
        <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-8">
          <div className="flex justify-center">
            <div className="border border-[#FACC15]/30 py-1 px-4 rounded-lg text-[#FACC15] text-sm font-semibold">
              Testimonials
            </div>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tighter mt-5 text-center">
            What Builders Say
          </h2>
          <p className="text-center mt-5 opacity-75">
            Hear from students who stopped watching and started building.
          </p>
        </div>
        <Component testimonials={testimonials} />
      </div>
    </section>
  );
};

export default Testimonials;
