import { memo } from 'react';
import { Star, Clock, MapPin } from 'lucide-react';
import { Restaurant, PRICE_RANGE_LABELS } from '@/types/restaurant';
import { cn } from '@/lib/utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick?: () => void;
}

function RestaurantCardComponent({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <article
      onClick={onClick}
      className={cn(
        "group relative bg-card rounded-2xl overflow-hidden cursor-pointer",
        "shadow-card hover:shadow-card-hover transition-all duration-300",
        "hover:-translate-y-1 animate-fade-in"
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        
        {/* Featured Badge */}
        {restaurant.isFeatured && (
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
            Featured
          </div>
        )}

        {/* Status Badge */}
        <div className={cn(
          "absolute top-3 right-3 px-2.5 py-1 text-xs font-semibold rounded-full",
          restaurant.isOpen 
            ? "bg-success text-success-foreground" 
            : "bg-muted text-muted-foreground"
        )}>
          {restaurant.isOpen ? 'Open' : 'Closed'}
        </div>

        {/* Bottom Info on Image */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-bold text-primary-foreground line-clamp-1 drop-shadow-lg">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-primary-foreground/90 drop-shadow">
              {restaurant.cuisine.slice(0, 2).join(' • ')}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Rating & Price Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 px-2 py-1 bg-star/10 rounded-lg">
              <Star className="h-4 w-4 fill-star text-star" />
              <span className="text-sm font-bold">{restaurant.rating.toFixed(1)}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              ({restaurant.reviewCount})
            </span>
          </div>
          
          <div className="flex items-center">
            {[1, 2, 3, 4].map((price) => (
              <span
                key={price}
                className={cn(
                  "text-sm font-bold",
                  price <= restaurant.priceRange 
                    ? "text-price-active" 
                    : "text-price-inactive"
                )}
              >
                ₦
              </span>
            ))}
          </div>
        </div>

        {/* Delivery Info */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{restaurant.deliveryTime.min}-{restaurant.deliveryTime.max} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            <span className="line-clamp-1">{restaurant.location.address.split(',')[0]}</span>
          </div>
        </div>

        {/* Dietary Tags */}
        {restaurant.dietaryOptions.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {restaurant.dietaryOptions.slice(0, 3).map(option => (
              <span
                key={option}
                className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full"
              >
                {option}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export const RestaurantCard = memo(RestaurantCardComponent);
