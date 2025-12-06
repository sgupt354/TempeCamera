import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Package, RotateCcw, Shield, Truck } from 'lucide-react';
import { storePolicy } from '../data/policies';
import { Separator } from './ui/separator';

interface PoliciesDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PoliciesDialog({ isOpen, onClose }: PoliciesDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Store Policies</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {/* Shipping */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-red-100 p-2 rounded">
                <Truck className="size-5 text-red-600" />
              </div>
              <h3>Shipping Information</h3>
            </div>
            <div className="space-y-2 text-sm ml-11">
              <p>
                <strong>Free Standard Shipping</strong> on orders over ${storePolicy.shipping.freeThreshold}
              </p>
              <p>
                Standard Shipping: ${storePolicy.shipping.standardCost.toFixed(2)} • Estimated {storePolicy.shipping.estimatedDays}
              </p>
              <p>
                Expedited Shipping: ${storePolicy.shipping.expeditedCost.toFixed(2)} • 1-2 business days
              </p>
              <p className="text-gray-600">
                All orders ship from our Tempe, Arizona location. Tracking provided for all shipments.
              </p>
            </div>
          </div>

          <Separator />

          {/* Returns */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-red-100 p-2 rounded">
                <RotateCcw className="size-5 text-red-600" />
              </div>
              <h3>Return Policy</h3>
            </div>
            <div className="space-y-2 text-sm ml-11">
              <p>
                <strong>{storePolicy.returns.window}-Day Return Window</strong> on all purchases
              </p>
              <p>
                No restocking fee on returns in original condition
              </p>
              <p className="text-gray-600">Return requirements:</p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {storePolicy.returns.conditions.map((condition, index) => (
                  <li key={index}>{condition}</li>
                ))}
              </ul>
              <p className="text-gray-600 pt-2">
                Return shipping is customer's responsibility unless item is defective or incorrect.
              </p>
            </div>
          </div>

          <Separator />

          {/* Warranty */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-red-100 p-2 rounded">
                <Shield className="size-5 text-red-600" />
              </div>
              <h3>Warranty Information</h3>
            </div>
            <div className="space-y-2 text-sm ml-11">
              <p>
                <strong>New Items:</strong> {storePolicy.warranty.new}
              </p>
              <p>
                <strong>Used Items:</strong> {storePolicy.warranty.used}
              </p>
              <p className="text-gray-600 pt-2">
                All used equipment is thoroughly inspected and tested before sale. We provide detailed 
                condition descriptions and shutter counts for camera bodies.
              </p>
            </div>
          </div>

          <Separator />

          {/* Tax */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-red-100 p-2 rounded">
                <Package className="size-5 text-red-600" />
              </div>
              <h3>Sales Tax</h3>
            </div>
            <div className="space-y-2 text-sm ml-11">
              <p>
                Sales tax is calculated based on your shipping address
              </p>
              <p className="text-gray-600">
                Arizona residents: 8.3% tax rate applies
              </p>
              <p className="text-gray-600">
                Out-of-state: Tax rates vary by destination state
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
