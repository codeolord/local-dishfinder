import { MapPin } from 'lucide-react';

export function HeroBanner() {
  return (
    <div className="relative bg-gradient-hero rounded-3xl overflow-hidden">
      {/* Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="relative px-6 py-10 md:px-10 md:py-14">
        <div className="flex items-center gap-2 text-primary-foreground/80 text-sm mb-2">
          <MapPin className="h-4 w-4" />
          <span>Lagos, Nigeria</span>
        </div>
        
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-3 max-w-xl">
          Discover the Best of Local Nigerian Cuisine
        </h1>
        
        <p className="text-primary-foreground/90 text-lg max-w-lg">
          From traditional Yoruba dishes to modern fusion, find your next favorite meal from hundreds of local restaurants.
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-foreground/10 rounded-full blur-2xl" />
      <div className="absolute top-0 -left-10 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
    </div>
  );
}
