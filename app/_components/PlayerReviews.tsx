import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Alex Dev",
    role: "Frontend Engineer",
    text: "CodeBox completely changed how I learn. The gamified progression made learning React feel like beating a video game!",
    avatarBg: "bg-blue-400",
  },
  {
    id: 2,
    name: "Sarah Script",
    role: "Fullstack Developer",
    text: "The 3D interactive Python modules are insane. I went from zero knowledge to building my own APIs in weeks.",
    avatarBg: "bg-pink-400",
  },
  {
    id: 3,
    name: "Jordan Byte",
    role: "AI Enthusiast",
    text: "Finally, a platform that doesn't just give you boring videos. The prompt engineering challenges are top tier.",
    avatarBg: "bg-yellow-400",
  },
];

export default function PlayerReviews() {
  return (
    <section className="w-full py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-game text-4xl md:text-5xl font-bold mb-4">Player <span className="text-primary">Reviews</span></h2>
        <p className="text-muted-foreground text-lg">See what other coders are saying about their journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <div 
            key={review.id}
            className="border-4 border-black rounded-2xl p-8 bg-card hover:-translate-y-2 transition-transform duration-300 shadow-[6px_6px_0px_#000] flex flex-col justify-between"
          >
            <div>
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" strokeWidth={2} />
                ))}
              </div>
              <p className="text-lg font-medium mb-8 leading-relaxed">"{review.text}"</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full border-2 border-black flex items-center justify-center font-game text-xl font-bold shadow-[2px_2px_0px_#000] ${review.avatarBg}`}>
                {review.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-game text-lg font-bold">{review.name}</h4>
                <p className="text-sm text-muted-foreground">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}