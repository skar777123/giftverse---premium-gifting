import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getGiftRecommendations } from '../services/geminiService';
import { AiSuggestion, UserPreferences } from '../types';

interface GiftAdvisorProps {
  onSearchCategory: (category: string) => void;
}

export const GiftAdvisor: React.FC<GiftAdvisorProps> = ({ onSearchCategory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [suggestions, setSuggestions] = useState<AiSuggestion[]>([]);
  
  const [prefs, setPrefs] = useState<UserPreferences>({
    recipientRelation: '',
    age: '',
    interests: '',
    budget: '₹2000 - ₹5000'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setPrefs({ ...prefs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStep(2); // Move to results view immediately to show loader
    try {
      const results = await getGiftRecommendations(prefs);
      setSuggestions(results);
    } catch (err) {
      console.error(err);
      // Fallback or error handling could go here
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-between group"
      >
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div className="text-left">
            <h3 className="text-xl font-bold">Need Gift Ideas?</h3>
            <p className="text-indigo-100 text-sm">Use our AI Gift Genius to find the perfect present.</p>
          </div>
        </div>
        <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
      </button>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-indigo-100 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 flex justify-between items-center text-white">
        <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-bold text-lg">AI Gift Genius</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white text-sm">Close</button>
      </div>

      <div className="p-6">
        {step === 1 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Who is this for?</label>
                <input 
                  type="text" 
                  name="recipientRelation" 
                  placeholder="e.g. Mom, Boyfriend, Colleague" 
                  required
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  value={prefs.recipientRelation}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                <input 
                  type="number" 
                  name="age" 
                  placeholder="e.g. 25" 
                  required
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  value={prefs.age}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Interests & Hobbies</label>
              <input 
                type="text" 
                name="interests" 
                placeholder="e.g. Gaming, Cooking, Hiking, Art" 
                required
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                value={prefs.interests}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Budget</label>
              <select 
                name="budget" 
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                value={prefs.budget}
                onChange={handleInputChange}
              >
                <option value="Under ₹1,000">Under ₹1,000</option>
                <option value="₹1,000 - ₹2,000">₹1,000 - ₹2,000</option>
                <option value="₹2,000 - ₹5,000">₹2,000 - ₹5,000</option>
                <option value="₹5,000 - ₹10,000">₹5,000 - ₹10,000</option>
                <option value="₹10,000+">₹10,000+</option>
              </select>
            </div>

            <button 
              type="submit" 
              className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
               Find Gifts <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-4">
                <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
                <p className="text-gray-500 text-center">Analysing interests and finding the perfect gifts...</p>
              </div>
            ) : (
              <>
                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                    <p className="text-indigo-800 text-sm">
                        Based on your inputs for a <strong>{prefs.age} year old {prefs.recipientRelation}</strong> who loves <strong>{prefs.interests}</strong>:
                    </p>
                </div>
                
                <div className="space-y-3">
                    {suggestions.map((suggestion, idx) => (
                        <div key={idx} className="border border-gray-200 p-3 rounded-lg hover:border-indigo-300 transition-colors bg-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-bold text-gray-800">{suggestion.productName}</h4>
                                    <p className="text-xs text-gray-500 mt-1">{suggestion.reason}</p>
                                </div>
                                <button 
                                    onClick={() => onSearchCategory(suggestion.suggestedCategory)}
                                    className="ml-2 px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full hover:bg-indigo-200 whitespace-nowrap"
                                >
                                    Browse {suggestion.suggestedCategory}
                                </button>
                            </div>
                        </div>
                    ))}
                    {suggestions.length === 0 && (
                        <div className="text-center text-gray-500 py-4">
                            No specific suggestions found. Try adjusting your preferences.
                        </div>
                    )}
                </div>

                <button 
                  onClick={() => setStep(1)} 
                  className="w-full py-2 text-gray-500 hover:text-gray-800 text-sm font-medium"
                >
                  Start Over
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};