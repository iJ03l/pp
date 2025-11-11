import React, { useState } from 'react';
import { Header } from '../components/Header';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { Rocket, Upload, CheckCircle, AlertCircle } from 'lucide-react';
export function CreateToken() {
  const {
    isConnected,
    createToken,
    balance
  } = useUser();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    description: '',
    image: '',
    initialSupply: 1000000,
    initialPrice: 0.001
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const creationFee = 10;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Token name is required';
    if (!formData.symbol.trim()) newErrors.symbol = 'Token symbol is required';
    if (formData.symbol.length > 6) newErrors.symbol = 'Symbol must be 6 characters or less';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.image.trim()) newErrors.image = 'Image URL is required';
    if (formData.initialSupply < 1000) newErrors.initialSupply = 'Minimum supply is 1,000';
    if (formData.initialPrice < 0.0001) newErrors.initialPrice = 'Minimum price is $0.0001';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    if (balance < creationFee) {
      alert('Insufficient balance to create token');
      return;
    }
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      await createToken(formData);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error) {
      alert('Failed to create token. Please try again.');
      setIsSubmitting(false);
    }
  };
  if (!isConnected) {
    return <div className="flex flex-col w-full min-h-screen bg-gray-950">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="text-center">
            <AlertCircle className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Wallet Not Connected
            </h2>
            <p className="text-gray-400 mb-6">
              Please connect your wallet to create a token
            </p>
          </div>
        </main>
      </div>;
  }
  if (isSuccess) {
    return <div className="flex flex-col w-full min-h-screen bg-gray-950">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-green-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Token Created!
            </h2>
            <p className="text-gray-400 mb-2">
              Your token {formData.symbol} has been successfully launched
            </p>
            <p className="text-gray-500 text-sm">Redirecting to home...</p>
          </div>
        </main>
      </div>;
  }
  return <div className="flex flex-col w-full min-h-screen bg-gray-950">
      <Header />
      <main className="flex-1 px-4 py-8 max-w-3xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Create New Token
          </h1>
          <p className="text-gray-400">
            Launch your own meme token on NEAR Protocol
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
            <h2 className="text-xl font-bold text-white mb-4">Token Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 mb-2">Token Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g., Cosmic Cat" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" />
                {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-gray-400 mb-2">
                  Token Symbol *
                </label>
                <input type="text" name="symbol" value={formData.symbol} onChange={handleChange} placeholder="e.g., CCAT" maxLength={6} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 uppercase" />
                {errors.symbol && <p className="text-red-400 text-sm mt-1">{errors.symbol}</p>}
              </div>
              <div>
                <label className="block text-gray-400 mb-2">
                  Description *
                </label>
                <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Tell us about your token..." rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 resize-none" />
                {errors.description && <p className="text-red-400 text-sm mt-1">
                    {errors.description}
                  </p>}
              </div>
              <div>
                <label className="block text-gray-400 mb-2">Image URL *</label>
                <div className="flex gap-2">
                  <input type="url" name="image" value={formData.image} onChange={handleChange} placeholder="https://example.com/image.jpg" className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" />
                  <button type="button" className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-400 hover:text-white hover:border-pink-500 transition-colors">
                    <Upload className="h-5 w-5" />
                  </button>
                </div>
                {errors.image && <p className="text-red-400 text-sm mt-1">{errors.image}</p>}
                {formData.image && <div className="mt-2">
                    <img src={formData.image} alt="Preview" className="w-24 h-24 rounded-lg object-cover" onError={e => {
                  e.currentTarget.style.display = 'none';
                }} />
                  </div>}
              </div>
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Token Economics
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 mb-2">
                  Initial Supply
                </label>
                <input type="number" name="initialSupply" value={formData.initialSupply} onChange={handleChange} min="1000" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" />
                {errors.initialSupply && <p className="text-red-400 text-sm mt-1">
                    {errors.initialSupply}
                  </p>}
              </div>
              <div>
                <label className="block text-gray-400 mb-2">
                  Initial Price (USD)
                </label>
                <input type="number" name="initialPrice" value={formData.initialPrice} onChange={handleChange} step="0.0001" min="0.0001" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500" />
                {errors.initialPrice && <p className="text-red-400 text-sm mt-1">
                    {errors.initialPrice}
                  </p>}
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Initial Market Cap</span>
                  <span className="text-white font-bold">
                    $
                    {(formData.initialSupply * formData.initialPrice).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Creation Fee</span>
                  <span className="text-pink-400 font-bold">
                    ${creationFee}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
            <div className="flex items-start gap-3 mb-4">
              <input type="checkbox" id="terms" className="mt-1" required />
              <label htmlFor="terms" className="text-gray-400 text-sm">
                I understand that creating a token requires a ${creationFee} fee
                and that I am responsible for the token's success and compliance
                with all applicable laws.
              </label>
            </div>
            <button type="submit" disabled={isSubmitting || balance < creationFee} className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 ${isSubmitting || balance < creationFee ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white'} transition-all`}>
              <Rocket className="h-5 w-5" />
              {isSubmitting ? 'Creating Token...' : balance < creationFee ? 'Insufficient Balance' : 'Launch Token'}
            </button>
          </div>
        </form>
      </main>
    </div>;
}