import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { resumeSale } from '@/store/posSlice';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { ShoppingBag, Clock } from 'lucide-react';

export const History: React.FC = () => {
  const { salesHistory, parkedSales, settings } = useSelector((state: RootState) => state.pos);
  const dispatch = useDispatch();
  const currency = settings.currency;

  return (
    <div className="h-full p-6 flex flex-col overflow-hidden bg-slate-50/30">
      <Tabs defaultValue="all" className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <TabsList className="bg-white border">
            <TabsTrigger value="all">All Sales</TabsTrigger>
            <TabsTrigger value="parked">
              Parked
              {parkedSales.length > 0 && <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center rounded-full bg-primary">{parkedSales.length}</Badge>}
            </TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock size={16} /> Last updated: {format(new Date(), 'HH:mm')}
          </div>
        </div>

        <TabsContent value="all" className="flex-1 mt-0">
          <ScrollArea className="h-[calc(100vh-250px)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
              {salesHistory.length === 0 ? (
                <div className="col-span-full py-20 text-center text-slate-400">
                  No sales history found.
                </div>
              ) : (
                salesHistory.map((sale) => (
                  <Card key={sale.id} className="border-slate-200">
                    <CardHeader className="pb-3 flex flex-row items-center justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-sm font-mono text-slate-500">{sale.id}</CardTitle>
                        <p className="text-xs text-slate-400">{format(new Date(sale.createdAt), 'MMM dd, yyyy HH:mm')}</p>
                      </div>
                      <Badge variant="outline" className="text-emerald-600 bg-emerald-50 border-emerald-100 uppercase tracking-wider text-[10px]">
                        {sale.paymentMethod}
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {sale.items.slice(0, 2).map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-slate-600 truncate mr-2">{item.quantity}x {item.name}</span>
                            <span className="font-medium">{currency}{(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                        {sale.items.length > 2 && (
                          <p className="text-xs text-slate-400">+{sale.items.length - 2} more items</p>
                        )}
                        <div className="pt-2 mt-2 border-t flex justify-between items-center">
                          <span className="font-bold text-slate-800">Total</span>
                          <span className="text-lg font-bold text-primary">{currency}{sale.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="parked" className="flex-1 mt-0">
          <ScrollArea className="h-[calc(100vh-250px)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
              {parkedSales.length === 0 ? (
                <div className="col-span-full py-20 text-center text-slate-400">
                  No parked sales.
                </div>
              ) : (
                parkedSales.map((sale) => (
                  <Card key={sale.id} className="border-slate-200 border-l-4 border-l-amber-400 shadow-md">
                    <CardHeader className="pb-3 flex flex-row items-center justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-sm font-mono text-slate-500">{sale.id}</CardTitle>
                        <p className="text-xs text-slate-400">{format(new Date(sale.createdAt), 'MMM dd, yyyy HH:mm')}</p>
                      </div>
                      <Badge variant="outline" className="text-amber-600 bg-amber-50 border-amber-100">
                        PARKED
                      </Badge>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 mb-4">
                        {sale.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-slate-600">{item.quantity}x {item.name}</span>
                            <span className="font-medium">{currency}{(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <Button
                        className="w-full h-10 gap-2 font-semibold"
                        onClick={() => dispatch(resumeSale(sale.id))}
                      >
                        <ShoppingBag size={16} /> Resume Sale
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
};
