import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { Alert, AlertDescription } from './ui/alert';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { CartItem } from '../types/product';
import { storePolicy } from '../data/policies';

interface CheckoutDialogProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
}

interface FormErrors {
  email?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  city?: string;
  zipCode?: string;
}

export function CheckoutDialog({ isOpen, onClose, items }: CheckoutDialogProps) {
  const [step, setStep] = useState<'info' | 'shipping' | 'review'>('info');
  const [createAccount, setCreateAccount] = useState(false);
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [errors, setErrors] = useState<FormErrors>({});
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: 'Tempe',
    state: 'AZ',
    zipCode: '85281',
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = shippingMethod === 'expedited' 
    ? storePolicy.shipping.expeditedCost 
    : (subtotal >= storePolicy.shipping.freeThreshold ? 0 : storePolicy.shipping.standardCost);
  const tax = subtotal * 0.083;
  const total = subtotal + shipping + tax;

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'email':
        if (!value) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
        break;
      case 'firstName':
      case 'lastName':
        if (!value) return `${name === 'firstName' ? 'First' : 'Last'} name is required`;
        break;
      case 'address':
        if (!value) return 'Address is required';
        break;
      case 'city':
        if (!value) return 'City is required';
        break;
      case 'zipCode':
        if (!value) return 'ZIP code is required';
        if (!/^\d{5}$/.test(value)) return 'ZIP code must be 5 digits';
        break;
    }
    return undefined;
  };

  const handleInputChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const handleInputBlur = (name: string, value: string) => {
    const error = validateField(name, value);
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const validateStep = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (step === 'info') {
      ['email', 'firstName', 'lastName'].forEach((field) => {
        const error = validateField(field, formData[field as keyof typeof formData]);
        if (error) newErrors[field as keyof FormErrors] = error;
      });
    } else if (step === 'shipping') {
      ['address', 'city', 'zipCode'].forEach((field) => {
        const error = validateField(field, formData[field as keyof typeof formData]);
        if (error) newErrors[field as keyof FormErrors] = error;
      });
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;

    if (step === 'info') setStep('shipping');
    else if (step === 'shipping') setStep('review');
  };

  const handleBack = () => {
    if (step === 'shipping') setStep('info');
    else if (step === 'review') setStep('shipping');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === 'info' && 'Contact Information'}
            {step === 'shipping' && 'Shipping Details'}
            {step === 'review' && 'Order Review'}
          </DialogTitle>
        </DialogHeader>

        {/* Progress indicator */}
        <div className="flex items-center gap-2 mb-6">
          <div className={`flex-1 h-1 rounded ${step !== 'info' ? 'bg-red-600' : 'bg-gray-200'}`} />
          <div className={`flex-1 h-1 rounded ${step === 'review' ? 'bg-red-600' : 'bg-gray-200'}`} />
        </div>

        {step === 'info' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Checkbox
                id="guest"
                checked={!createAccount}
                onCheckedChange={(checked) => setCreateAccount(!checked)}
              />
              <Label htmlFor="guest" className="cursor-pointer">
                Continue as guest (faster checkout)
              </Label>
            </div>

            <div>
              <Label htmlFor="email">
                Email <span className="text-red-600">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                onBlur={(e) => handleInputBlur('email', e.target.value)}
                className={errors.email ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-600'}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">
                  First Name <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  onBlur={(e) => handleInputBlur('firstName', e.target.value)}
                  className={errors.firstName ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-600'}
                  aria-required="true"
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                />
                {errors.firstName && (
                  <p id="firstName-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="lastName">
                  Last Name <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  onBlur={(e) => handleInputBlur('lastName', e.target.value)}
                  className={errors.lastName ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-600'}
                  aria-required="true"
                  aria-invalid={!!errors.lastName}
                  aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                />
                {errors.lastName && (
                  <p id="lastName-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 'shipping' && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="address">
                Street Address <span className="text-red-600">*</span>
              </Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                onBlur={(e) => handleInputBlur('address', e.target.value)}
                className={errors.address ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-600'}
                aria-required="true"
                aria-invalid={!!errors.address}
                aria-describedby={errors.address ? 'address-error' : undefined}
              />
              {errors.address && (
                <p id="address-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="size-3" />
                  {errors.address}
                </p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="city">
                  City <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  onBlur={(e) => handleInputBlur('city', e.target.value)}
                  className={errors.city ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-600'}
                  aria-required="true"
                  aria-invalid={!!errors.city}
                  aria-describedby={errors.city ? 'city-error' : undefined}
                />
                {errors.city && (
                  <p id="city-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.city}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={formData.state}
                  disabled
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="zipCode">
                  ZIP Code <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="zipCode"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  onBlur={(e) => handleInputBlur('zipCode', e.target.value)}
                  className={errors.zipCode ? 'border-red-500 focus:ring-red-500' : 'focus:ring-red-600'}
                  maxLength={5}
                  aria-required="true"
                  aria-invalid={!!errors.zipCode}
                  aria-describedby={errors.zipCode ? 'zipCode-error' : undefined}
                />
                {errors.zipCode && (
                  <p id="zipCode-error" className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.zipCode}
                  </p>
                )}
              </div>
            </div>

            <Separator className="my-6" />

            <div>
              <Label>Shipping Method</Label>
              <RadioGroup value={shippingMethod} onValueChange={setShippingMethod} className="mt-3 space-y-3">
                <div className="flex items-center justify-between border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="standard" id="standard" />
                    <Label htmlFor="standard" className="cursor-pointer">
                      <div>Standard Shipping</div>
                      <div className="text-sm text-gray-500">3-5 business days</div>
                    </Label>
                  </div>
                  <div className="text-right">
                    {subtotal >= storePolicy.shipping.freeThreshold ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `$${storePolicy.shipping.standardCost.toFixed(2)}`
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between border rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="expedited" id="expedited" />
                    <Label htmlFor="expedited" className="cursor-pointer">
                      <div>Expedited Shipping</div>
                      <div className="text-sm text-gray-500">1-2 business days</div>
                    </Label>
                  </div>
                  <div>${storePolicy.shipping.expeditedCost.toFixed(2)}</div>
                </div>
              </RadioGroup>
            </div>
          </div>
        )}

        {step === 'review' && (
          <div className="space-y-6">
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="size-4 text-green-600" />
              <AlertDescription className="text-sm text-green-800">
                Order information complete. Review your details below.
              </AlertDescription>
            </Alert>

            <div>
              <h4 className="mb-2">Contact</h4>
              <p className="text-sm text-gray-600">{formData.email}</p>
              <p className="text-sm text-gray-600">{formData.firstName} {formData.lastName}</p>
            </div>

            <div>
              <h4 className="mb-2">Shipping Address</h4>
              <p className="text-sm text-gray-600">{formData.address}</p>
              <p className="text-sm text-gray-600">
                {formData.city}, {formData.state} {formData.zipCode}
              </p>
            </div>

            <div>
              <h4 className="mb-2">Shipping Method</h4>
              <p className="text-sm text-gray-600">
                {shippingMethod === 'standard' ? 'Standard (3-5 days)' : 'Expedited (1-2 days)'}
              </p>
            </div>

            <Separator />

            <div>
              <h4 className="mb-3">Order Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal ({items.length} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (AZ 8.3%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span>Total</span>
                  <span className="text-xl">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          {step !== 'info' && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              Back
            </Button>
          )}
          <Button 
            onClick={step === 'review' ? onClose : handleNext}
            className="flex-1 bg-red-600 hover:bg-red-700 focus:ring-2 focus:ring-red-600"
          >
            {step === 'review' ? 'Complete Order' : 'Continue'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}