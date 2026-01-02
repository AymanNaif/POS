import React from 'react';
import { Trash2, Minus, Plus, ShoppingCart, CreditCard, Banknote } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { addToCart, updateCartItemQuantity, removeFromCart, clearCart, parkSale, completeSale } from '@/store/posSlice';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export const Cart: React.FC = () => {
  const { cart, products, settings } = useSelector((state: RootState) => state.pos);
  const dispatch = useDispatch();
  const { toast } = useToast();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const taxRate = settings.taxRate / 100;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  const currency = settings.currency;

  const handleAddToCart = (item: any) => {
    const product = products.find(p => p.id === item.id);
    if (product && item.quantity >= product.stock) {
      toast({
        title: "Out of Stock",
        description: `Cannot add more ${item.name}. Only ${product.stock} available.`,
        variant: "destructive"
      });
      return;
    }
    dispatch(addToCart(item));
  };

  const handleCheckout = (method: 'cash' | 'card') => {
    if (cart.length === 0) return;
    dispatch(completeSale({ paymentMethod: method }));
    toast({
      title: "Sale Completed",
      description: `Total: ${currency}${total.toFixed(2)} paid via ${method}`,
    });
  };

  const handlePark = () => {
    if (cart.length === 0) return;
    dispatch(parkSale());
    toast({
      title: "Sale Parked",
      description: "You can resume this sale later from History.",
    });
  };

  return (
    <div className="flex flex-col h-full bg-white border-l w-full lg:w-[400px] shadow-2xl relative z-20">
      <div className="p-6 border-b flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-2">
          <ShoppingCart size={20} className="text-primary" />
          <h2 className="font-semibold text-slate-800">Current Order</h2>
        </div>
        <Badge variant="outline" className="bg-white">
          {cart.reduce((acc, i) => acc + i.quantity, 0)} items
        </Badge>
      </div>


      <ScrollArea className="flex-1">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400 p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
              <ShoppingCart size={32} />
            </div>
            <p className="text-sm">Your order is empty</p>
            <p className="text-xs mt-1">Select products to start a sale</p>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-3 group animate-in slide-in-from-right duration-200">
                <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                  {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-slate-800 truncate">{item.name}</h4>
                  <p className="text-xs text-slate-500">{currency}{item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => dispatch(updateCartItemQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                  >
                    <Minus size={14} />
                  </Button>
                  <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => handleAddToCart(item)}
                  >
                    <Plus size={14} />
                  </Button>
                </div>
                <div className="flex flex-col items-end justify-center min-w-[60px]">
                  <p className="text-sm font-bold text-slate-800">{currency}{(item.price * item.quantity).toFixed(2)}</p>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="text-xs text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      <div className="p-6 bg-slate-50 border-t space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-slate-500">
            <span>Subtotal</span>
            <span>{currency}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-500">
            <span>Tax ({settings.taxRate}%)</span>
            <span>{currency}{tax.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-bold text-slate-800">
            <span>Total</span>
            <span>{currency}{total.toFixed(2)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12 border-slate-300" onClick={() => dispatch(clearCart())}>
            <Trash2 size={16} className="mr-2" /> Clear
          </Button>
          <Button variant="outline" className="h-12 border-slate-300" onClick={handlePark}>
            Park Sale
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            className="h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg"
            onClick={() => handleCheckout('cash')}
            disabled={cart.length === 0}
          >
            <Banknote size={20} className="mr-2" /> CASH
          </Button>
          <Button
            className="h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-lg shadow-primary/20"
            onClick={() => handleCheckout('card')}
            disabled={cart.length === 0}
          >
            <CreditCard size={20} className="mr-2" /> CARD
          </Button>
        </div>
      </div>
    </div>
  );
};
