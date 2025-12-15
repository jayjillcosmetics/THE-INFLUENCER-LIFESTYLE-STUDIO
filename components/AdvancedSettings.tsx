import React, { useState, useRef } from 'react';

interface AdvancedSettingsProps {
    hairstyle: string;
    setHairstyle: (s: string) => void;
    nails: string;
    setNails: (s: string) => void;
    outfit: string;
    setOutfit: (s: string) => void;
    skinComplexion: string;
    setSkinComplexion: (s: string) => void;
    makeup: string;
    setMakeup: (s: string) => void;
    vlogStyle: string;
    setVlogStyle: (s: string) => void;
    // New Props
    luxuryCar: string;
    setLuxuryCar: (s: string) => void;
    environment: string;
    setEnvironment: (s: string) => void;
    wardrobeImage: File | null;
    setWardrobeImage: (f: File | null) => void;
}

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto mb-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const SettingButton: React.FC<{
  onClick: () => void;
  isActive: boolean;
  children: React.ReactNode;
}> = ({ onClick, isActive, children }) => (
  <button
    onClick={onClick}
    className={`w-full p-2 rounded-lg border text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-[#ff00ff]
      ${isActive
        ? 'bg-[#ff00ff] border-[#ff00ff] text-white shadow-lg'
        : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700 hover:border-gray-600'
      }`}
  >
    {children}
  </button>
);

interface OptionGroupProps {
    label: string;
    options: readonly string[];
    selected: string;
    onSelect: (option: string) => void;
}

const OptionGroup: React.FC<OptionGroupProps> = ({ label, options, selected, onSelect }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {options.map(opt => (
                <SettingButton
                    key={opt}
                    onClick={() => onSelect(opt)}
                    isActive={selected === opt}
                >
                    {opt}
                </SettingButton>
            ))}
        </div>
    </div>
  );


const COMPLEXION_OPTIONS = ['Default', 'Glowing', 'Matte', 'Dewy', 'Satin', 'Bronzed'] as const;
const HAIRSTYLE_OPTIONS = [
    'Default', 'Ponytail', 'Waves', 'Bob', 'Bun', 'Braids', 
    'Straight', 'Curly', 'Pixie Cut', 'Updo', 
    'Long Hair', 'Short Hair', 'Shoulder Length', 'Extensions', 'Bangs'
] as const;
const NAIL_OPTIONS = ['Default', 'French', 'Nude', 'Red', 'Chrome', 'Black'] as const;
const OUTFIT_OPTIONS = ['Default', 'Gown', 'Blouse', 'Leather', 'Casual', 'Cocktail', 'White Labcoat', 'Medical Scrubs', 'Business Suit', 'Gym Wear', 'Swimwear'] as const;
const MAKEUP_OPTIONS = ['Default', 'Natural', 'Soft Glam', 'Bold Lip', 'Smokey Eye', 'No Makeup', 'Cat Eye', 'Contoured', 'Glossy'] as const;
const VLOG_STYLE_OPTIONS = ['Default', 'Talking Head', 'Mirror Selfie', 'Travel Vlog', 'Tech Review', 'GRWM'] as const;
const LUXURY_CAR_OPTIONS = ['None', 'Porsche 911', 'G-Wagon', 'Ferrari', 'Lamborghini', 'Rolls Royce', 'Range Rover', 'Tesla Model X', 'Bentley', '2025 Cadillac Escalade', 'Chevy Tahoe', 'Corvette', 'BMW'] as const;
const ENVIRONMENT_OPTIONS = ['Studio', 'Rooftop', 'Spa', 'Beauty Bar', 'Penthouse', 'Luxury Boutique', 'Garden', 'Beach Sunset', 'City Street', 'Medical Lab Office'] as const;


export const AdvancedSettings: React.FC<AdvancedSettingsProps> = ({
    hairstyle, setHairstyle,
    nails, setNails,
    outfit, setOutfit,
    skinComplexion, setSkinComplexion,
    makeup, setMakeup,
    vlogStyle, setVlogStyle,
    luxuryCar, setLuxuryCar,
    environment, setEnvironment,
    wardrobeImage, setWardrobeImage
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setWardrobeImage(e.target.files[0]);
        }
    };

    const handleRemoveFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setWardrobeImage(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-lg">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-3 text-left font-semibold text-gray-200 hover:bg-gray-800/50"
                aria-expanded={isOpen}
            >
                <span>Advanced Customization</span>
                <ChevronDownIcon className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[80rem] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="p-4 border-t border-gray-800 space-y-6">
                     
                     {/* Wardrobe Reference Section */}
                     <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Wardrobe Reference (Optional)</label>
                        <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="relative w-full h-24 border border-dashed border-gray-700 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#ff00ff] hover:bg-gray-800 transition-colors"
                        >
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleFileChange} 
                                accept="image/*" 
                                className="hidden" 
                            />
                            {wardrobeImage ? (
                                <div className="flex items-center space-x-4">
                                    <div className="h-16 w-16 relative">
                                        <img 
                                            src={URL.createObjectURL(wardrobeImage)} 
                                            alt="Wardrobe Ref" 
                                            className="h-full w-full object-cover rounded-md"
                                        />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-sm text-gray-300 font-medium truncate max-w-[150px]">{wardrobeImage.name}</p>
                                        <button 
                                            onClick={handleRemoveFile}
                                            className="text-xs text-red-400 flex items-center mt-1 hover:text-red-300"
                                        >
                                            <TrashIcon /> Remove
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <UploadIcon />
                                    <span className="text-xs text-gray-500">Upload an image to copy the outfit</span>
                                </div>
                            )}
                        </div>
                     </div>

                     <OptionGroup 
                        label="Environment / Location"
                        options={ENVIRONMENT_OPTIONS}
                        selected={environment}
                        onSelect={setEnvironment}
                     />
                     <OptionGroup 
                        label="Luxury Cars (Prop)"
                        options={LUXURY_CAR_OPTIONS}
                        selected={luxuryCar}
                        onSelect={setLuxuryCar}
                     />
                     <OptionGroup 
                        label="Skin Complexion"
                        options={COMPLEXION_OPTIONS}
                        selected={skinComplexion}
                        onSelect={setSkinComplexion}
                     />
                     <OptionGroup 
                        label="Makeup Look"
                        options={MAKEUP_OPTIONS}
                        selected={makeup}
                        onSelect={setMakeup}
                     />
                     <OptionGroup 
                        label="Hairstyle"
                        options={HAIRSTYLE_OPTIONS}
                        selected={hairstyle}
                        onSelect={setHairstyle}
                     />
                     <OptionGroup 
                        label="Outfit Style"
                        options={OUTFIT_OPTIONS}
                        selected={outfit}
                        onSelect={setOutfit}
                     />
                     <OptionGroup 
                        label="Nails"
                        options={NAIL_OPTIONS}
                        selected={nails}
                        onSelect={setNails}
                     />
                     <OptionGroup 
                        label="Vlog Style / Context"
                        options={VLOG_STYLE_OPTIONS}
                        selected={vlogStyle}
                        onSelect={setVlogStyle}
                     />
                </div>
            </div>
        </div>
    );
};