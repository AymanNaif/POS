import React, { useState } from 'react';
import { Search, Filter, ArrowUpAz, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProductGridProps {
  products: Product[]; // Currently passed as prop, but we'll also use store for settings
  onAddToCart: (product: Product) => void;
}

type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'stock-low';

export const ProductGrid: React.FC<ProductGridProps> = ({ products: initialProducts, onAddToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [stockFilter, setStockFilter] = useState('all');

  const { products: storeProducts, settings } = useSelector((state: RootState) => state.pos);
  const currency = settings.currency;

  // Use store products if initialProducts is not provided or to ensure sync
  const products = initialProducts.length > 0 ? initialProducts : storeProducts;

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const processedProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;

      let matchesStock = true;
      if (stockFilter === 'in-stock') matchesStock = product.stock > 0;
      if (stockFilter === 'low-stock') matchesStock = product.stock > 0 && product.stock < 10;

      return matchesSearch && matchesCategory && matchesStock;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name-asc': return a.name.localeCompare(b.name);
        case 'name-desc': return b.name.localeCompare(a.name);
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'stock-low': return a.stock - b.stock;
        default: return 0;
      }
    });

  return (
    <div className="flex flex-col h-full p-6 pb-0">
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Search products or scan SKU..."
            className="pl-10 h-11 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="h-11 w-11 relative">
              <Filter size={18} />
              {(sortBy !== 'name-asc' || stockFilter !== 'all') && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="flex items-center gap-2">
              <ArrowUpAz size={14} /> Sort By
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <DropdownMenuRadioItem value="name-asc" className="text-sm">Name (A-Z)</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="name-desc" className="text-sm">Name (Z-A)</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="price-asc" className="text-sm">Price (Low to High)</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="price-desc" className="text-sm">Price (High to Low)</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="stock-low" className="text-sm">Stock (Lowest First)</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>

            <DropdownMenuSeparator />
            <DropdownMenuLabel className="flex items-center gap-2">
              <Check size={14} /> Availability
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup value={stockFilter} onValueChange={setStockFilter}>
              <DropdownMenuRadioItem value="all" className="text-sm">All Items</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="in-stock" className="text-sm">In Stock Only</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="low-stock" className="text-sm">Low Stock warnings</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            className="rounded-full px-6 h-9 whitespace-nowrap"
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <ScrollArea className="flex-1 -mx-2">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 px-2 pb-6">
          {processedProducts.map((product) => (
            <Card
              key={product.id}
              className={cn(
                "group transition-all duration-200 border-slate-200 overflow-hidden relative",
                product.stock > 0 ? "cursor-pointer hover:shadow-lg" : "opacity-75 cursor-not-allowed"
              )}
              onClick={() => product.stock > 0 && onAddToCart(product)}
            >
              <div className="aspect-square bg-slate-100 relative overflow-hidden">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className={cn(
                      "w-full h-full object-cover transition-transform duration-300",
                      product.stock > 0 && "group-hover:scale-110"
                    )}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300">
                    No Image
                  </div>
                )}

                {product.stock === 0 && (
                  <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center z-10 backdrop-blur-[2px]">
                    <span className="bg-white text-slate-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-xl">
                      Sold Out
                    </span>
                  </div>
                )}

                <div className="absolute top-2 right-2 z-20">
                  <Badge
                    variant={product.stock === 0 ? "outline" : product.stock < 10 ? "destructive" : "secondary"}
                    className={cn(
                      "opacity-90",
                      product.stock === 0 && "bg-slate-800 text-white border-none"
                    )}
                  >
                    {product.stock === 0 ? "Out of Stock" : `${product.stock} available`}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-3">
                <p className="text-xs text-slate-500 font-mono mb-1">{product.sku}</p>
                <h3 className="font-medium text-slate-800 line-clamp-1">{product.name}</h3>
                <p className="text-primary font-bold mt-1">{currency}{product.price.toFixed(2)}</p>
              </CardContent>
            </Card>
          ))}
          {processedProducts.length === 0 && (
            <div className="col-span-full py-20 text-center animate-in fade-in duration-500">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                <Search size={24} className="text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900">No products found</h3>
              <p className="text-slate-500 mt-1">Try adjusting your search or filters</p>
              <Button
                variant="link"
                className="mt-2 text-primary"
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All');
                  setSortBy('name-asc');
                  setStockFilter('all');
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
