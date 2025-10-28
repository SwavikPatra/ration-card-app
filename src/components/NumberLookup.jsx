import { useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';

export default function NumberLookup() {
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const numberMap = {
    "19135110008": 1,
    "19135110009": 2,
    "19135110010": 3,
    "19135110053": 4,
    "19135110065": 5,
    "19135110076": 6,
    "19135110099": 7,
    "19135110142": 8,
    "19135110140": 9,
    "19135110144": 10,
    "19135110162": 11,
    "19135110178": 12,
    "19135110194": 13,
    "19135110240": 14,
    "19135110243": 15,
    "19135110244": 16,
    "19135110291": 17,
    "19135110308": 18,
    "19135110309": 19,
    "19135110312": 20,
    "19135110321": 21,
    "19135110332": 22
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const trimmedInput = inputValue.trim();
    
    if (!trimmedInput) {
      setError('Please enter a number');
      return;
    }

    if (numberMap.hasOwnProperty(trimmedInput)) {
      setResult(numberMap[trimmedInput]);
    } else {
      setError('Number not found');
    }
  };

  const handleReset = () => {
    setInputValue('');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-3xl shadow-2xl p-10 space-y-8">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">Number Lookup</h1>
            <p className="text-gray-500 text-lg">Enter your ration card number</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-600 text-xl font-medium mb-3 text-center">
                Enter Ration Card Number
              </label>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
                className="w-full px-6 py-6 text-3xl font-semibold text-center border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-6 rounded-2xl font-bold text-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Find Serial Number
            </button>
          </div>

          {result !== null && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-3xl p-10 text-center animate-fade-in space-y-6">
              <p className="text-xl text-green-600 font-semibold mb-3">Serial Number</p>
              <p className="text-8xl font-bold text-green-700">{result}</p>
              <button
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                <RotateCcw className="w-6 h-6" />
                Search Another
              </button>
            </div>
          )}

          {error && (
            <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 rounded-3xl p-6 text-center">
              <p className="text-red-600 font-semibold text-xl">{error}</p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}