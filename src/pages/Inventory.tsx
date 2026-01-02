import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { addProduct, updateProduct, deleteProduct } from '../store/posSlice';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '../components/ui/table';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import {
  Pencil,
  Trash2,
  Search,
  PackagePlus,
  ArrowUpDown,
  ArrowUpAz
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Label } from "../components/ui/label";
import type { Product } from '../types';
import { useToast } from '../hooks/use-toast';
import { cn } from '../lib/utils';

type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'stock-low' | 'stock-high';

const InventoryPage: React.FC = () => {
  const { products, settings } = useSelector((state: RootState) => state.pos);
  const dispatch = useDispatch();
  const { toast } = useToast();
  const currency = settings.currency;

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<{ id: string, name: string } | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,
    category: '',
    sku: '',
    stock: 0,
    image: '',
  });

  const processedProducts = products
    .filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'name-asc': return a.name.localeCompare(b.name);
        case 'name-desc': return b.name.localeCompare(a.name);
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'stock-low': return a.stock - b.stock;
        case 'stock-high': return b.stock - a.stock;
        default: return 0;
      }
    });

  const handleOpenDialog = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: 0,
        category: '',
        sku: `SKU-${Math.floor(Math.random() * 10000)}`,
        stock: 0,
        image: '',
      });
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingProduct) {
      dispatch(updateProduct({ ...editingProduct, ...formData } as Product));
      toast({ title: "Product Updated", description: `${formData.name} updated successfully.` });
    } else {
      const newProduct: Product = {
        ...formData,
        id: Date.now().toString(),
      } as Product;
      dispatch(addProduct(newProduct));
      toast({ title: "Product Added", description: `${formData.name} added to catalog.` });
    }

    setIsDialogOpen(false);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      dispatch(deleteProduct(productToDelete.id));
      toast({ title: "Product Deleted", variant: "destructive", description: `${productToDelete.name} has been removed.` });
      setProductToDelete(null);
      setIsDeleteAlertOpen(false);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col gap-6 overflow-hidden bg-slate-50/10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventory</h2>
          <p className="text-slate-500 mt-1">Manage your catalog and monitor real-time stock levels.</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()} className="gap-2 shadow-lg shadow-primary/20 h-12 px-6">
              <PackagePlus size={20} /> Add New Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle className="text-xl">{editingProduct ? 'Update Product' : 'Create Product'}</DialogTitle>
              </DialogHeader>
              <div className="grid gap-5 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="name" className="text-sm font-semibold">Product Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="h-11 border-slate-200"
                    placeholder="e.g. Arabica Coffee Beans"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="sku" className="text-sm font-semibold">SKU</Label>
                    <Input
                      id="sku"
                      value={formData.sku}
                      onChange={e => setFormData({ ...formData, sku: e.target.value })}
                      className="h-11 border-slate-200"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="category" className="text-sm font-semibold">Category</Label>
                    <Input
                      id="category"
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                      className="h-11 border-slate-200"
                      placeholder="e.g. Beans"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="price">{`Price (${currency})`}</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      className="h-11 border-slate-200"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="stock" className="text-sm font-semibold">Available Stock</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={formData.stock}
                      onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                      className="h-11 border-slate-200"
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="image" className="text-sm font-semibold">Image URL</Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    className="h-11 border-slate-200"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button type="submit" className="px-8 flex-1 sm:flex-none">Save Changes</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="p-5 border-b bg-slate-50/30 flex justify-between items-center gap-4">
          <div className="relative flex-1 max-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input
              placeholder="Search by product name or SKU code..."
              className="pl-10 h-10 border-slate-200 bg-white"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-10 border-slate-200">
                  <ArrowUpDown size={14} className="mr-2" /> Sort
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="flex items-center gap-2">
                  <ArrowUpAz size={14} /> Sort Options
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                  <DropdownMenuRadioItem value="name-asc" className="text-sm">Name (A-Z)</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="name-desc" className="text-sm">Name (Z-A)</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="price-asc" className="text-sm">Price (Low to High)</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="price-desc" className="text-sm">Price (High to Low)</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="stock-low" className="text-sm">Stock (Lowest First)</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="stock-high" className="text-sm">Stock (Highest First)</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[100px] py-4">Image</TableHead>
                <TableHead className="py-4 font-semibold text-slate-700">Name & SKU</TableHead>
                <TableHead className="py-4 font-semibold text-slate-700">Category</TableHead>
                <TableHead className="text-right py-4 font-semibold text-slate-700">Price</TableHead>
                <TableHead className="text-right py-4 font-semibold text-slate-700">Stock</TableHead>
                <TableHead className="text-right py-4 font-semibold text-slate-700 pr-8">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {processedProducts.map((product) => (
                <TableRow key={product.id} className="group hover:bg-slate-50/50 transition-colors">
                  <TableCell className="py-4">
                    <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden border border-slate-200 shadow-sm">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300">
                          <PackagePlus size={20} />
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{product.name}</span>
                      <span className="text-xs font-mono text-slate-400 mt-0.5">{product.sku}</span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none font-medium">
                      {product.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right py-4 font-bold text-slate-900">{currency}{product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right py-4">
                    <div className="flex items-center justify-end gap-2">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold",
                        product.stock < 10
                          ? "bg-amber-100 text-amber-700"
                          : product.stock === 0
                            ? "bg-red-100 text-red-700"
                            : "bg-emerald-100 text-emerald-700"
                      )}>
                        {product.stock} in stock
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right py-4 pr-8">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 border-slate-200 text-slate-500 hover:text-primary hover:border-primary/30"
                        onClick={() => handleOpenDialog(product)}
                      >
                        <Pencil size={16} />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200"
                        onClick={() => {
                          setProductToDelete({ id: product.id, name: product.name });
                          setIsDeleteAlertOpen(true);
                        }}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {processedProducts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-64 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                        <Search size={24} />
                      </div>
                      <p className="font-medium">No results found</p>
                      <p className="text-xs mt-1">Try searching for something else or add a new product.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove <strong>{productToDelete?.name}</strong> from your catalog. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">Delete Product</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default InventoryPage;
