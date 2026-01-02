import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { updateSettings, resetSystem } from '@/store/posSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import {
  Store,
  Percent,
  Save,
  Trash2,
  DollarSign,
  ShieldAlert
} from 'lucide-react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const SettingsPage: React.FC = () => {
  const currentSettings = useSelector((state: RootState) => state.pos.settings);
  const dispatch = useDispatch();
  const { toast } = useToast();

  const [formData, setFormData] = useState(currentSettings);

  const handleSave = () => {
    dispatch(updateSettings(formData));
    toast({
      title: "Settings Saved",
      description: "Business configuration has been updated successfully.",
    });
  };

  const handleReset = () => {
    dispatch(resetSystem());
    toast({
      title: "System Reset",
      description: "All sales data and history have been cleared.",
      variant: "destructive",
    });
  };

  return (
    <div className="p-8 h-full overflow-auto bg-slate-50/10">
      <div className="max-w-4xl mx-auto space-y-8 pb-12">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Settings</h2>
          <p className="text-slate-500 mt-1">Configure your business details, regional settings, and tax rates.</p>
        </div>

        <div className="grid gap-8">
          {/* Business Profile */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <div className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center mb-2">
                <Store className="text-primary" size={20} />
              </div>
              <CardTitle>Business Profile</CardTitle>
              <CardDescription>This information will appear on printed receipts and reports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input
                    id="storeName"
                    value={formData.storeName}
                    onChange={e => setFormData({ ...formData, storeName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="col-span-full space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Settings */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <div className="bg-amber-500/10 w-10 h-10 rounded-lg flex items-center justify-center mb-2">
                <DollarSign className="text-amber-600" size={20} />
              </div>
              <CardTitle>Regional & Tax Settings</CardTitle>
              <CardDescription>Manage currency formats and tax calculations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency Symbol</Label>
                  <Input
                    id="currency"
                    value={formData.currency}
                    onChange={e => setFormData({ ...formData, currency: e.target.value })}
                    placeholder="$"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <div className="relative">
                    <Input
                      id="taxRate"
                      type="number"
                      value={formData.taxRate}
                      onChange={e => setFormData({ ...formData, taxRate: parseFloat(e.target.value) })}
                      className="pr-10"
                    />
                    <Percent className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="outline" className="h-11 px-8" onClick={() => setFormData(currentSettings)}>
              Discard Changes
            </Button>
            <Button className="h-11 px-8 gap-2 shadow-lg shadow-primary/20" onClick={handleSave}>
              <Save size={18} /> Save Settings
            </Button>
          </div>

          <Separator className="my-4" />

          {/* Danger Zone */}
          <Card className="border-red-100 bg-red-50/30">
            <CardHeader>
              <div className="bg-red-500/10 w-10 h-10 rounded-lg flex items-center justify-center mb-2">
                <ShieldAlert className="text-red-600" size={20} />
              </div>
              <CardTitle className="text-red-900">Danger Zone</CardTitle>
              <CardDescription className="text-red-600/70">Irreversible actions that affect your entire system data.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-white border border-red-100 shadow-sm">
                <div>
                  <h4 className="font-bold text-slate-900">Reset Transaction History</h4>
                  <p className="text-sm text-slate-500">This will wipe all completed and parked sales. Inventory will remain.</p>
                </div>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="gap-2">
                      <Trash2 size={16} /> Reset Data
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action will permanently delete all sales history and parked transactions.
                        Your product catalog and categories will not be affected.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleReset} className="bg-red-600 hover:bg-red-700">Confirm Reset</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
