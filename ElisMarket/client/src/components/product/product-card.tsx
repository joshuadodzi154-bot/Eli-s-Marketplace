import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Star } from "lucide-react";
import { ProductWithCategory } from "@shared/schema";
import { useCart } from "@/contexts/cart-context";

interface ProductCardProps {
  product: ProductWithCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />);
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />);
    }

    return stars;
  };

  const getProductBadge = () => {
    if (product.tags?.includes("featured")) {
      return <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">Featured</Badge>;
    }
    if (product.tags?.includes("bestseller")) {
      return <Badge className="absolute top-3 left-3 bg-green-500 text-white">Best Seller</Badge>;
    }
    if (product.tags?.includes("sale")) {
      return <Badge className="absolute top-3 left-3 bg-red-500 text-white">Sale</Badge>;
    }
    return null;
  };

  return (
    <Link href={`/products/${product.slug}`} data-testid={`card-product-${product.id}`}>
      <Card className="cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-lg">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover rounded-t-lg"
            data-testid={`img-product-${product.id}`}
          />
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-3 right-3 bg-white/80 hover:bg-white shadow-sm"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            data-testid={`button-wishlist-${product.id}`}
          >
            <Heart className="h-4 w-4" />
          </Button>
          {getProductBadge()}
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-semibold mb-2" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2" data-testid={`text-product-description-${product.id}`}>
            {product.description}
          </p>
          
          <div className="flex items-center mb-3">
            <div className="flex">
              {renderStars(parseFloat(product.rating || "0"))}
            </div>
            <span className="text-sm text-muted-foreground ml-2" data-testid={`text-reviews-${product.id}`}>
              ({product.reviewCount} reviews)
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-primary" data-testid={`text-price-${product.id}`}>
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${product.id}`}>
                  ${product.originalPrice}
                </span>
              )}
            </div>
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="bg-primary text-primary-foreground hover:bg-blue-600"
              data-testid={`button-add-to-cart-${product.id}`}
            >
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
