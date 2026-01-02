import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ProductGrid } from '@/components/ProductGrid';
import { Cart } from '@/components/Cart';
import { addToCart } from '@/store/posSlice';
import type { RootState } from '@/store';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/types';

const POSPage: React.FC = () => {
  const dispatch = useDispatch();
  const { products, cart } = useSelector((state: RootState) => state.pos);
  const { toast } = useToast();

  const handleAddToCart = (product: Product) => {
    const cartItem = cart.find(item => item.id === product.id);
    const catalogItem = products.find(p => p.id === product.id);

    if (catalogItem) {
      const currentQty = cartItem ? cartItem.quantity : 0;
      if (currentQty >= catalogItem.stock) {
        toast({
          title: "Stock Limit Reached",
          description: `You already have all available ${product.name} in your cart (${catalogItem.stock} items).`,
          variant: "destructive"
        });
        return;
      }
      dispatch(addToCart(product));
    }
  };

  return (
    <div className="flex h-full w-full">
      <div className="flex-1 min-w-0">
        <ProductGrid
          products={products}
          onAddToCart={handleAddToCart}
        />
      </div>
      <Cart />
    </div>
  );
};

export default POSPage;
