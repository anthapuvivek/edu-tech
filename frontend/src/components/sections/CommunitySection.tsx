import { Button } from "@/components/ui/button";

const CommunitySection = () => {
  // Sample avatar images - using placeholder circles for now
  const communityMembers = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 1}`,
  }));

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-orange-400 p-12 text-center">
          {/* Background decoration circles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-8">
              {Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm"
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Join Educator Zone
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join Our{" "}
              <span className="text-yellow-300 font-semibold">Growing Community</span>{" "}
              Strong Community for a Brighter Future
            </p>

            {/* Community avatars */}
            <div className="flex justify-center items-center gap-4 mb-8">
              {communityMembers.map((member) => (
                <div
                  key={member.id}
                  className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/30 overflow-hidden"
                >
                  <img
                    src={member.avatar}
                    alt={`Community member ${member.id}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-white/90 font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Join Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;