import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface ProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormErrors {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  city?: string;
  zipCode?: string;
}

export function ProfileDialog({ isOpen, onClose }: ProfileDialogProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [registerData, setRegisterData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    address: '',
    city: 'Tempe',
    state: 'AZ',
    zipCode: '85281',
  });

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'email':
        if (!value) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
        break;
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 6) return 'Password must be at least 6 characters';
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

  const handleInputChange = (
    type: 'login' | 'register',
    name: string,
    value: string
  ) => {
    if (type === 'login') {
      setLoginData((prev) => ({ ...prev, [name]: value }));
    } else {
      setRegisterData((prev) => ({ ...prev, [name]: value }));
    }
    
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

  const handleLogin = () => {
    const newErrors: FormErrors = {};
    
    ['email', 'password'].forEach((field) => {
      const error = validateField(field, loginData[field as keyof typeof loginData]);
      if (error) newErrors[field as keyof FormErrors] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate login
    setIsLoggedIn(true);
  };

  const handleRegister = () => {
    const newErrors: FormErrors = {};
    
    ['email', 'password', 'firstName', 'lastName', 'address', 'city', 'zipCode'].forEach((field) => {
      const error = validateField(field, registerData[field as keyof typeof registerData]);
      if (error) newErrors[field as keyof FormErrors] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate account creation
    setAccountCreated(true);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAccountCreated(false);
    setLoginData({ email: '', password: '' });
    setRegisterData({
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      address: '',
      city: 'Tempe',
      state: 'AZ',
      zipCode: '85281',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isLoggedIn ? 'My Account' : 'Sign In or Create Account'}</DialogTitle>
        </DialogHeader>

        {isLoggedIn ? (
          <div className="space-y-4 py-4">
            {accountCreated && (
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="size-4 text-green-600" />
                <AlertDescription className="text-sm text-green-800">
                  Account created successfully! You can now proceed with shopping.
                </AlertDescription>
              </Alert>
            )}

            <div>
              <h3 className="mb-2">Account Information</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> {registerData.email || loginData.email}</p>
                {registerData.firstName && (
                  <>
                    <p><strong>Name:</strong> {registerData.firstName} {registerData.lastName}</p>
                    <p><strong>Address:</strong></p>
                    <p className="pl-4">{registerData.address}</p>
                    <p className="pl-4">{registerData.city}, {registerData.state} {registerData.zipCode}</p>
                  </>
                )}
              </div>
            </div>

            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="w-full"
            >
              Sign Out
            </Button>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'register')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Sign In</TabsTrigger>
              <TabsTrigger value="register">Create Account</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              <div>
                <Label htmlFor="login-email">
                  Email <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  value={loginData.email}
                  onChange={(e) => handleInputChange('login', 'email', e.target.value)}
                  onBlur={(e) => handleInputBlur('email', e.target.value)}
                  className={errors.email ? 'border-red-500' : ''}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="login-password">
                  Password <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  value={loginData.password}
                  onChange={(e) => handleInputChange('login', 'password', e.target.value)}
                  onBlur={(e) => handleInputBlur('password', e.target.value)}
                  className={errors.password ? 'border-red-500' : ''}
                  aria-invalid={!!errors.password}
                />
                {errors.password && (
                  <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.password}
                  </p>
                )}
              </div>

              <Button 
                onClick={handleLogin}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Sign In
              </Button>

              <p className="text-xs text-gray-500 text-center">
                Use any email and password (min 6 characters)
              </p>
            </TabsContent>

            <TabsContent value="register" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="reg-firstName">
                    First Name <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="reg-firstName"
                    value={registerData.firstName}
                    onChange={(e) => handleInputChange('register', 'firstName', e.target.value)}
                    onBlur={(e) => handleInputBlur('firstName', e.target.value)}
                    className={errors.firstName ? 'border-red-500' : ''}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="size-3" />
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="reg-lastName">
                    Last Name <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="reg-lastName"
                    value={registerData.lastName}
                    onChange={(e) => handleInputChange('register', 'lastName', e.target.value)}
                    onBlur={(e) => handleInputBlur('lastName', e.target.value)}
                    className={errors.lastName ? 'border-red-500' : ''}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="size-3" />
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="reg-email">
                  Email <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="reg-email"
                  type="email"
                  value={registerData.email}
                  onChange={(e) => handleInputChange('register', 'email', e.target.value)}
                  onBlur={(e) => handleInputBlur('email', e.target.value)}
                  className={errors.email ? 'border-red-500' : ''}
                />
                {errors.email && (
                  <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="reg-password">
                  Password <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="reg-password"
                  type="password"
                  value={registerData.password}
                  onChange={(e) => handleInputChange('register', 'password', e.target.value)}
                  onBlur={(e) => handleInputBlur('password', e.target.value)}
                  className={errors.password ? 'border-red-500' : ''}
                />
                {errors.password && (
                  <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="reg-address">
                  Street Address <span className="text-red-600">*</span>
                </Label>
                <Input
                  id="reg-address"
                  value={registerData.address}
                  onChange={(e) => handleInputChange('register', 'address', e.target.value)}
                  onBlur={(e) => handleInputBlur('address', e.target.value)}
                  className={errors.address ? 'border-red-500' : ''}
                  placeholder="123 Main St"
                />
                {errors.address && (
                  <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle className="size-3" />
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="reg-city">City</Label>
                  <Input
                    id="reg-city"
                    value={registerData.city}
                    onChange={(e) => handleInputChange('register', 'city', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="reg-state">State</Label>
                  <Input
                    id="reg-state"
                    value={registerData.state}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="reg-zipCode">ZIP</Label>
                  <Input
                    id="reg-zipCode"
                    value={registerData.zipCode}
                    onChange={(e) => handleInputChange('register', 'zipCode', e.target.value)}
                    onBlur={(e) => handleInputBlur('zipCode', e.target.value)}
                    className={errors.zipCode ? 'border-red-500' : ''}
                    maxLength={5}
                  />
                </div>
              </div>

              <Button 
                onClick={handleRegister}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Create Account
              </Button>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
}