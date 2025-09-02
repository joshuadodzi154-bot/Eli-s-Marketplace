import { type Category, type Product, type CartItem, type InsertCategory, type InsertProduct, type InsertCartItem, type ProductWithCategory, type CartItemWithProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Products
  getProducts(filters?: { categoryId?: string; featured?: boolean; search?: string }): Promise<ProductWithCategory[]>;
  getProductById(id: string): Promise<ProductWithCategory | undefined>;
  getProductBySlug(slug: string): Promise<ProductWithCategory | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Cart
  getCartItems(sessionId: string): Promise<CartItemWithProduct[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;

  constructor() {
    this.categories = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoryData = [
      { id: "1", name: "Electronics", slug: "electronics", description: "Latest gadgets & tech", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" },
      { id: "2", name: "Fashion", slug: "fashion", description: "Trendy clothing & style", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" },
      { id: "3", name: "Home & Garden", slug: "home-garden", description: "Decor & essentials", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" },
      { id: "4", name: "Sports", slug: "sports", description: "Fitness & outdoor gear", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" }
    ];

    categoryData.forEach(cat => this.categories.set(cat.id, cat));

    // Seed products
    const productData = [
      {
        id: "1",
        name: "Premium Wireless Headphones",
        slug: "premium-wireless-headphones",
        description: "High-quality audio experience with noise cancellation and long battery life.",
        price: "199.99",
        originalPrice: "249.99",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "1",
        featured: true,
        inStock: true,
        rating: "4.8",
        reviewCount: 124,
        tags: ["featured", "wireless", "audio"],
        createdAt: new Date()
      },
      {
        id: "2",
        name: "Luxury Watch",
        slug: "luxury-watch",
        description: "Elegant timepiece for professionals with premium materials and craftsmanship.",
        price: "599.99",
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "2",
        featured: true,
        inStock: true,
        rating: "4.6",
        reviewCount: 89,
        tags: ["luxury", "accessories"],
        createdAt: new Date()
      },
      {
        id: "3",
        name: "Latest Smartphone",
        slug: "latest-smartphone",
        description: "Advanced features and design with cutting-edge technology and premium build quality.",
        price: "899.99",
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "1",
        featured: true,
        inStock: true,
        rating: "4.9",
        reviewCount: 256,
        tags: ["bestseller", "mobile", "technology"],
        createdAt: new Date()
      },
      {
        id: "4",
        name: "Athletic Running Shoes",
        slug: "athletic-running-shoes",
        description: "Comfortable and durable design perfect for running and athletic activities.",
        price: "129.99",
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "4",
        featured: true,
        inStock: true,
        rating: "4.4",
        reviewCount: 67,
        tags: ["sports", "footwear"],
        createdAt: new Date()
      },
      {
        id: "5",
        name: "Premium Coffee Maker",
        slug: "premium-coffee-maker",
        description: "Perfect brew every morning with advanced brewing technology and sleek design.",
        price: "249.99",
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "3",
        featured: true,
        inStock: true,
        rating: "4.7",
        reviewCount: 143,
        tags: ["kitchen", "appliances"],
        createdAt: new Date()
      },
      {
        id: "6",
        name: "Professional Camera",
        slug: "professional-camera",
        description: "Capture life's precious moments with professional-grade image quality and features.",
        price: "1299.99",
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "1",
        featured: true,
        inStock: true,
        rating: "4.6",
        reviewCount: 92,
        tags: ["photography", "professional"],
        createdAt: new Date()
      },
      {
        id: "7",
        name: "High-Performance Laptop",
        slug: "high-performance-laptop",
        description: "Perfect for work and gaming with powerful specs and premium build quality.",
        price: "1599.99",
        originalPrice: "1899.99",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "1",
        featured: true,
        inStock: true,
        rating: "4.8",
        reviewCount: 178,
        tags: ["sale", "computers", "gaming"],
        createdAt: new Date()
      },
      {
        id: "8",
        name: "Designer Sunglasses",
        slug: "designer-sunglasses",
        description: "UV protection with style featuring premium materials and fashionable design.",
        price: "89.99",
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        categoryId: "2",
        featured: true,
        inStock: true,
        rating: "4.2",
        reviewCount: 45,
        tags: ["fashion", "accessories"],
        createdAt: new Date()
      }
    ];

    productData.forEach(product => this.products.set(product.id, product));
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  // Products
  async getProducts(filters?: { categoryId?: string; featured?: boolean; search?: string }): Promise<ProductWithCategory[]> {
    let products = Array.from(this.products.values());

    if (filters?.categoryId) {
      products = products.filter(p => p.categoryId === filters.categoryId);
    }

    if (filters?.featured !== undefined) {
      products = products.filter(p => p.featured === filters.featured);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.description?.toLowerCase().includes(search)
      );
    }

    return products.map(product => ({
      ...product,
      category: this.categories.get(product.categoryId || "")
    }));
  }

  async getProductById(id: string): Promise<ProductWithCategory | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;

    return {
      ...product,
      category: this.categories.get(product.categoryId || "")
    };
  }

  async getProductBySlug(slug: string): Promise<ProductWithCategory | undefined> {
    const product = Array.from(this.products.values()).find(p => p.slug === slug);
    if (!product) return undefined;

    return {
      ...product,
      category: this.categories.get(product.categoryId || "")
    };
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      createdAt: new Date() 
    };
    this.products.set(id, product);
    return product;
  }

  // Cart
  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    
    return items.map(item => {
      const product = this.products.get(item.productId);
      if (!product) throw new Error(`Product not found: ${item.productId}`);
      
      return {
        ...item,
        product
      };
    });
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.sessionId === insertCartItem.sessionId && item.productId === insertCartItem.productId
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += insertCartItem.quantity;
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    }

    const id = randomUUID();
    const cartItem: CartItem = { 
      ...insertCartItem, 
      id, 
      createdAt: new Date() 
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;

    if (quantity <= 0) {
      this.cartItems.delete(id);
      return item;
    }

    item.quantity = quantity;
    this.cartItems.set(id, item);
    return item;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    items.forEach(item => this.cartItems.delete(item.id));
    return true;
  }
}

export const storage = new MemStorage();
