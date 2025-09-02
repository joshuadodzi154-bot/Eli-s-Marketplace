import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award, Heart, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="text-center py-16" data-testid="section-about-hero">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-about-title">
            About Eli's Marketplace
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-subtitle">
            We're passionate about bringing you the best products from around the world, 
            with exceptional quality and unmatched customer service.
          </p>
        </section>

        {/* Mission Section */}
        <section className="py-16" data-testid="section-mission">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6" data-testid="text-mission-title">Our Mission</h2>
              <p className="text-muted-foreground mb-6" data-testid="text-mission-description">
                At Eli's Marketplace, we believe that shopping should be an enjoyable and trustworthy experience. 
                Our mission is to connect customers with high-quality products while providing exceptional 
                service and building lasting relationships.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Badge className="bg-primary">Quality</Badge>
                  <span>We curate only the finest products</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className="bg-primary">Trust</Badge>
                  <span>Transparent pricing and honest reviews</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className="bg-primary">Service</Badge>
                  <span>Customer satisfaction is our priority</span>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Our mission and values"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
                data-testid="img-mission"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-accent rounded-lg" data-testid="section-stats">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2" data-testid="text-customers-stat">50K+</h3>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2" data-testid="text-products-stat">10K+</h3>
              <p className="text-muted-foreground">Quality Products</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2" data-testid="text-satisfaction-stat">99%</h3>
              <p className="text-muted-foreground">Satisfaction Rate</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-2" data-testid="text-countries-stat">25+</h3>
              <p className="text-muted-foreground">Countries Served</p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16" data-testid="section-story">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
                alt="Eli, founder of Eli's Marketplace"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
                data-testid="img-founder"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6" data-testid="text-story-title">Our Story</h2>
              <p className="text-muted-foreground mb-6" data-testid="text-story-description">
                Founded in 2020 by Eli Thompson, our marketplace started as a small online store with a 
                simple vision: to make quality products accessible to everyone. What began as a passion 
                project has grown into a thriving community of customers who trust us for their shopping needs.
              </p>
              <p className="text-muted-foreground mb-6">
                Today, we partner with trusted brands and artisans worldwide to bring you carefully 
                curated products across multiple categories. Every item in our marketplace is selected 
                with care, ensuring that you receive only the best.
              </p>
              <div className="bg-primary/10 p-6 rounded-lg">
                <p className="text-primary font-semibold italic" data-testid="text-founder-quote">
                  "Our customers are at the heart of everything we do. Their trust and satisfaction 
                  drive us to constantly improve and exceed expectations."
                </p>
                <p className="text-muted-foreground mt-2">— Eli Thompson, Founder</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16" data-testid="section-values">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-values-title">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid="text-value-quality">Excellence</h3>
                <p className="text-muted-foreground">
                  We strive for excellence in every aspect of our business, from product selection 
                  to customer service.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid="text-value-integrity">Integrity</h3>
                <p className="text-muted-foreground">
                  Honesty and transparency are the foundation of our relationships with customers 
                  and partners.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid="text-value-community">Community</h3>
                <p className="text-muted-foreground">
                  We believe in building a strong community where customers feel valued and heard.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
