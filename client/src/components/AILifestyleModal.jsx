import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, ChevronRight } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Let's find your masterpiece.",
    question: "What defines your ideal Lifestyle?",
    options: [
      {
        id: "oceanic",
        title: "Oceanic Serenity",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80",
        color: "rgba(0, 100, 255, 0.2)"
      },
      {
        id: "urban",
        title: "Urban Pulse",
        image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80",
        color: "rgba(212, 175, 55, 0.2)"
      },
      {
        id: "oasis",
        title: "Secluded Oasis",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
        color: "rgba(0, 128, 0, 0.2)"
      }
    ]
  },
  {
    id: 2,
    title: "The Foundation",
    question: "Your architectural preference?",
    options: [
      {
        id: "modern",
        title: "Ultra-Modern Glass",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
        color: "rgba(255, 255, 255, 0.1)"
      },
      {
        id: "classic",
        title: "Classic Mansion",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
        color: "rgba(212, 175, 55, 0.2)"
      },
      {
        id: "avant-garde",
        title: "Avant-Garde",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80",
        color: "rgba(255, 0, 255, 0.1)"
      }
    ]
  }
];

const processingMessages = [
  "Scanning private listings in Spain and Dubai...",
  "Filtering by architectural preferences...",
  "Calculating ROI for your lifestyle profile...",
  "Match Found: 98% Compatibility."
];

const globalCountryCodes = [
  { code: "+93", label: "Afghanistan", flag: "🇦🇫" },
  { code: "+355", label: "Albania", flag: "🇦🇱" },
  { code: "+213", label: "Algeria", flag: "🇩🇿" },
  { code: "+376", label: "Andorra", flag: "🇦🇩" },
  { code: "+244", label: "Angola", flag: "🇦🇴" },
  { code: "+1-264", label: "Anguilla", flag: "🇦🇮" },
  { code: "+1-268", label: "Antigua and Barbuda", flag: "🇦🇬" },
  { code: "+54", label: "Argentina", flag: "🇦🇷" },
  { code: "+374", label: "Armenia", flag: "🇦🇲" },
  { code: "+297", label: "Aruba", flag: "🇦🇼" },
  { code: "+61", label: "Australia", flag: "🇦🇺" },
  { code: "+43", label: "Austria", flag: "🇦🇹" },
  { code: "+994", label: "Azerbaijan", flag: "🇦🇿" },
  { code: "+1-242", label: "Bahamas", flag: "🇧🇸" },
  { code: "+973", label: "Bahrain", flag: "🇧🇭" },
  { code: "+880", label: "Bangladesh", flag: "🇧🇩" },
  { code: "+1-246", label: "Barbados", flag: "🇧🇧" },
  { code: "+375", label: "Belarus", flag: "🇧🇾" },
  { code: "+32", label: "Belgium", flag: "🇧🇪" },
  { code: "+501", label: "Belize", flag: "🇧🇿" },
  { code: "+229", label: "Benin", flag: "🇧🇯" },
  { code: "+1-441", label: "Bermuda", flag: "🇧🇲" },
  { code: "+975", label: "Bhutan", flag: "🇧🇹" },
  { code: "+591", label: "Bolivia", flag: "🇧🇴" },
  { code: "+387", label: "Bosnia and Herzegovina", flag: "🇧🇦" },
  { code: "+267", label: "Botswana", flag: "🇧🇼" },
  { code: "+55", label: "Brazil", flag: "🇧🇷" },
  { code: "+673", label: "Brunei", flag: "🇧🇳" },
  { code: "+359", label: "Bulgaria", flag: "🇧🇬" },
  { code: "+226", label: "Burkina Faso", flag: "🇧🇫" },
  { code: "+257", label: "Burundi", flag: "🇧🇮" },
  { code: "+855", label: "Cambodia", flag: "🇰🇭" },
  { code: "+237", label: "Cameroon", flag: "🇨🇲" },
  { code: "+1", label: "Canada", flag: "🇨🇦" },
  { code: "+238", label: "Cape Verde", flag: "🇨🇻" },
  { code: "+1-345", label: "Cayman Islands", flag: "🇰🇾" },
  { code: "+236", label: "Central African Republic", flag: "🇨🇫" },
  { code: "+235", label: "Chad", flag: "🇹🇩" },
  { code: "+56", label: "Chile", flag: "🇨🇱" },
  { code: "+86", label: "China", flag: "🇨🇳" },
  { code: "+57", label: "Colombia", flag: "🇨🇴" },
  { code: "+269", label: "Comoros", flag: "🇰🇲" },
  { code: "+242", label: "Congo", flag: "🇨🇬" },
  { code: "+243", label: "Congo (DRC)", flag: "🇨🇩" },
  { code: "+682", label: "Cook Islands", flag: "🇨🇰" },
  { code: "+506", label: "Costa Rica", flag: "🇨🇷" },
  { code: "+225", label: "Ivory Coast", flag: "🇨🇮" },
  { code: "+385", label: "Croatia", flag: "🇭🇷" },
  { code: "+53", label: "Cuba", flag: "🇨🇺" },
  { code: "+357", label: "Cyprus", flag: "🇨🇾" },
  { code: "+420", label: "Czech Republic", flag: "🇨🇿" },
  { code: "+45", label: "Denmark", flag: "🇩🇰" },
  { code: "+253", label: "Djibouti", flag: "🇩🇯" },
  { code: "+1-767", label: "Dominica", flag: "🇩🇲" },
  { code: "+1-809", label: "Dominican Republic", flag: "🇩🇴" },
  { code: "+593", label: "Ecuador", flag: "🇪🇨" },
  { code: "+20", label: "Egypt", flag: "🇪🇬" },
  { code: "+503", label: "El Salvador", flag: "🇸🇻" },
  { code: "+240", label: "Equatorial Guinea", flag: "🇬🇶" },
  { code: "+291", label: "Eritrea", flag: "🇪🇷" },
  { code: "+372", label: "Estonia", flag: "🇪🇪" },
  { code: "+251", label: "Ethiopia", flag: "🇪🇹" },
  { code: "+679", label: "Fiji", flag: "🇫🇯" },
  { code: "+358", label: "Finland", flag: "🇫🇮" },
  { code: "+33", label: "France", flag: "🇫🇷" },
  { code: "+241", label: "Gabon", flag: "🇬🇦" },
  { code: "+220", label: "Gambia", flag: "🇬🇲" },
  { code: "+995", label: "Georgia", flag: "🇬🇪" },
  { code: "+49", label: "Germany", flag: "🇩🇪" },
  { code: "+233", label: "Ghana", flag: "🇬🇭" },
  { code: "+350", label: "Gibraltar", flag: "🇬🇮" },
  { code: "+30", label: "Greece", flag: "🇬🇷" },
  { code: "+299", label: "Greenland", flag: "🇬🇱" },
  { code: "+1-473", label: "Grenada", flag: "🇬🇩" },
  { code: "+502", label: "Guatemala", flag: "🇬🇹" },
  { code: "+224", label: "Guinea", flag: "🇬🇳" },
  { code: "+245", label: "Guinea-Bissau", flag: "🇬🇼" },
  { code: "+592", label: "Guyana", flag: "🇬🇾" },
  { code: "+509", label: "Haiti", flag: "🇭🇹" },
  { code: "+504", label: "Honduras", flag: "🇭🇳" },
  { code: "+852", label: "Hong Kong", flag: "🇭🇰" },
  { code: "+36", label: "Hungary", flag: "🇭🇺" },
  { code: "+354", label: "Iceland", flag: "🇮🇸" },
  { code: "+91", label: "India", flag: "🇮🇳" },
  { code: "+62", label: "Indonesia", flag: "🇮🇩" },
  { code: "+98", label: "Iran", flag: "🇮🇷" },
  { code: "+964", label: "Iraq", flag: "🇮🇶" },
  { code: "+353", label: "Ireland", flag: "🇮🇪" },
  { code: "+972", label: "Israel", flag: "🇮🇱" },
  { code: "+39", label: "Italy", flag: "🇮🇹" },
  { code: "+1-876", label: "Jamaica", flag: "🇯🇲" },
  { code: "+81", label: "Japan", flag: "🇯🇵" },
  { code: "+962", label: "Jordan", flag: "🇯🇴" },
  { code: "+7", label: "Kazakhstan", flag: "🇰🇿" },
  { code: "+254", label: "Kenya", flag: "🇰🇪" },
  { code: "+686", label: "Kiribati", flag: "🇰🇮" },
  { code: "+965", label: "Kuwait", flag: "🇰🇼" },
  { code: "+996", label: "Kyrgyzstan", flag: "🇰🇬" },
  { code: "+856", label: "Laos", flag: "🇱🇦" },
  { code: "+371", label: "Latvia", flag: "🇱🇻" },
  { code: "+961", label: "Lebanon", flag: "🇱🇧" },
  { code: "+266", label: "Lesotho", flag: "🇱🇸" },
  { code: "+231", label: "Liberia", flag: "🇱🇷" },
  { code: "+218", label: "Libya", flag: "🇱🇾" },
  { code: "+423", label: "Liechtenstein", flag: "🇱🇮" },
  { code: "+370", label: "Lithuania", flag: "🇱🇹" },
  { code: "+352", label: "Luxembourg", flag: "🇱🇺" },
  { code: "+853", label: "Macau", flag: "🇲🇴" },
  { code: "+389", label: "North Macedonia", flag: "🇲🇰" },
  { code: "+261", label: "Madagascar", flag: "🇲🇬" },
  { code: "+265", label: "Malawi", flag: "🇲🇼" },
  { code: "+60", label: "Malaysia", flag: "🇲🇾" },
  { code: "+960", label: "Maldives", flag: "🇲🇻" },
  { code: "+223", label: "Mali", flag: "🇲🇱" },
  { code: "+356", label: "Malta", flag: "🇲🇹" },
  { code: "+692", label: "Marshall Islands", flag: "🇲🇭" },
  { code: "+222", label: "Mauritania", flag: "🇲🇷" },
  { code: "+230", label: "Mauritius", flag: "🇲🇺" },
  { code: "+52", label: "Mexico", flag: "🇲🇽" },
  { code: "+691", label: "Micronesia", flag: "🇫🇲" },
  { code: "+373", label: "Moldova", flag: "🇲🇩" },
  { code: "+377", label: "Monaco", flag: "🇲🇨" },
  { code: "+976", label: "Mongolia", flag: "🇲🇳" },
  { code: "+382", label: "Montenegro", flag: "🇲🇪" },
  { code: "+1-664", label: "Montserrat", flag: "🇲🇸" },
  { code: "+212", label: "Morocco", flag: "🇲🇦" },
  { code: "+258", label: "Mozambique", flag: "🇲🇿" },
  { code: "+95", label: "Myanmar", flag: "🇲🇲" },
  { code: "+264", label: "Namibia", flag: "🇳🇦" },
  { code: "+674", label: "Nauru", flag: "🇳🇷" },
  { code: "+977", label: "Nepal", flag: "🇳🇵" },
  { code: "+31", label: "Netherlands", flag: "🇳🇱" },
  { code: "+687", label: "New Caledonia", flag: "🇳🇨" },
  { code: "+64", label: "New Zealand", flag: "🇳🇿" },
  { code: "+505", label: "Nicaragua", flag: "🇳🇮" },
  { code: "+227", label: "Niger", flag: "🇳🇪" },
  { code: "+234", label: "Nigeria", flag: "🇳🇬" },
  { code: "+683", label: "Niue", flag: "🇳🇺" },
  { code: "+850", label: "North Korea", flag: "🇰🇵" },
  { code: "+47", label: "Norway", flag: "🇳🇴" },
  { code: "+968", label: "Oman", flag: "🇴🇲" },
  { code: "+92", label: "Pakistan", flag: "🇵🇰" },
  { code: "+680", label: "Palau", flag: "🇵🇼" },
  { code: "+970", label: "Palestine", flag: "🇵🇸" },
  { code: "+507", label: "Panama", flag: "🇵🇦" },
  { code: "+675", label: "Papua New Guinea", flag: "🇵🇬" },
  { code: "+595", label: "Paraguay", flag: "🇵🇾" },
  { code: "+51", label: "Peru", flag: "🇵🇪" },
  { code: "+63", label: "Philippines", flag: "🇵🇭" },
  { code: "+48", label: "Poland", flag: "🇵🇱" },
  { code: "+351", label: "Portugal", flag: "🇵🇹" },
  { code: "+1-787", label: "Puerto Rico", flag: "🇵🇷" },
  { code: "+974", label: "Qatar", flag: "🇶🇦" },
  { code: "+40", label: "Romania", flag: "🇷🇴" },
  { code: "+7", label: "Russia", flag: "🇷🇺" },
  { code: "+250", label: "Rwanda", flag: "🇷🇼" },
  { code: "+1-869", label: "Saint Kitts and Nevis", flag: "🇰🇳" },
  { code: "+1-758", label: "Saint Lucia", flag: "🇱🇨" },
  { code: "+1-784", label: "Saint Vincent", flag: "🇻🇨" },
  { code: "+685", label: "Samoa", flag: "🇼🇸" },
  { code: "+378", label: "San Marino", flag: "🇸🇲" },
  { code: "+239", label: "Sao Tome and Principe", flag: "🇸🇹" },
  { code: "+966", label: "Saudi Arabia", flag: "🇸🇦" },
  { code: "+221", label: "Senegal", flag: "🇸🇳" },
  { code: "+381", label: "Serbia", flag: "🇷🇸" },
  { code: "+248", label: "Seychelles", flag: "🇸🇨" },
  { code: "+232", label: "Sierra Leone", flag: "🇸🇱" },
  { code: "+65", label: "Singapore", flag: "🇸🇬" },
  { code: "+421", label: "Slovakia", flag: "🇸🇰" },
  { code: "+386", label: "Slovenia", flag: "🇸🇮" },
  { code: "+677", label: "Solomon Islands", flag: "🇸🇧" },
  { code: "+252", label: "Somalia", flag: "🇸🇴" },
  { code: "+27", label: "South Africa", flag: "🇿🇦" },
  { code: "+82", label: "South Korea", flag: "🇰🇷" },
  { code: "+211", label: "South Sudan", flag: "🇸🇸" },
  { code: "+34", label: "Spain", flag: "🇪🇸" },
  { code: "+94", label: "Sri Lanka", flag: "🇱🇰" },
  { code: "+249", label: "Sudan", flag: "🇸🇩" },
  { code: "+597", label: "Suriname", flag: "🇸🇷" },
  { code: "+268", label: "Swaziland", flag: "🇸🇿" },
  { code: "+46", label: "Sweden", flag: "🇸🇪" },
  { code: "+41", label: "Switzerland", flag: "🇨🇭" },
  { code: "+963", label: "Syria", flag: "🇸🇾" },
  { code: "+886", label: "Taiwan", flag: "🇹🇼" },
  { code: "+992", label: "Tajikistan", flag: "🇹🇯" },
  { code: "+255", label: "Tanzania", flag: "🇹🇿" },
  { code: "+66", label: "Thailand", flag: "🇹🇭" },
  { code: "+670", label: "Timor-Leste", flag: "🇹🇱" },
  { code: "+228", label: "Togo", flag: "🇹🇬" },
  { code: "+676", label: "Tonga", flag: "🇹🇴" },
  { code: "+1-868", label: "Trinidad and Tobago", flag: "🇹🇹" },
  { code: "+216", label: "Tunisia", flag: "🇹🇳" },
  { code: "+90", label: "Turkey", flag: "🇹🇷" },
  { code: "+993", label: "Turkmenistan", flag: "🇹🇲" },
  { code: "+688", label: "Tuvalu", flag: "🇹🇻" },
  { code: "+256", label: "Uganda", flag: "🇺🇬" },
  { code: "+380", label: "Ukraine", flag: "🇺🇦" },
  { code: "+971", label: "UAE", flag: "🇦🇪" },
  { code: "+44", label: "UK", flag: "🇬🇧" },
  { code: "+1", label: "USA", flag: "🇺🇸" },
  { code: "+598", label: "Uruguay", flag: "🇺🇾" },
  { code: "+998", label: "Uzbekistan", flag: "🇺🇿" },
  { code: "+678", label: "Vanuatu", flag: "🇻🇺" },
  { code: "+58", label: "Venezuela", flag: "🇻🇪" },
  { code: "+84", label: "Vietnam", flag: "🇻🇳" },
  { code: "+681", label: "Wallis and Futuna", flag: "🇼🇫" },
  { code: "+967", label: "Yemen", flag: "🇾🇪" },
  { code: "+260", label: "Zambia", flag: "🇿🇲" },
  { code: "+263", label: "Zimbabwe", flag: "🇿🇼" }
].sort((a, b) => a.label.localeCompare(b.label));

export default function AILifestyleModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [hoveredOption, setHoveredOption] = useState(null);
  const [processingIdx, setProcessingIdx] = useState(0);
  const [formData, setFormData] = useState({ name: "", phone: "", countryCode: "+971" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    if (step === 4) {
      const interval = setInterval(() => {
        setProcessingIdx((prev) => {
          if (prev < processingMessages.length - 1) return prev + 1;
          clearInterval(interval);
          setTimeout(() => setStep(5), 1500);
          return prev;
        });
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [step]);

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setHoveredOption(null);
      setProcessingIdx(0);
      setFormData({ name: "", phone: "", countryCode: "+971" });
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.phone.trim()) newErrors.phone = "Contact number is required";
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setStep(7);
  };

  const budgetOptions = [
    { id: "tier1", main: "Up to €1.5M", sub: "≈ AED 6M · Apartments, Townhouses & Off-Plan" },
    { id: "tier2", main: "€1.5M — 3M", sub: "≈ AED 6M — 12M · Villas & Penthouses" },
    { id: "tier3", main: "€3M — 6M", sub: "≈ AED 12M — 25M · Prime Estates" },
    { id: "tier4", main: "€6M — 12M", sub: "≈ AED 25M — 50M · Ultra-Premium Estates" },
    { id: "tier5", main: "€12M+", sub: "≈ AED 50M+ · Trophy Assets" }
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] w-screen h-[100dvh] bg-[#0a0a0a]/95 backdrop-blur-3xl overflow-y-auto"
      >
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 transition-colors duration-700 pointer-events-none"
          style={{ 
            backgroundColor: hoveredOption?.color || 'transparent'
          }}
        />

        {/* Dynamic Glow */}
        <AnimatePresence>
          {hoveredOption && hoveredOption.color && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.4, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 blur-[150px] rounded-full pointer-events-none"
              style={{ backgroundColor: hoveredOption.color }}
            />
          )}
        </AnimatePresence>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed top-8 right-8 z-[110] p-4 text-white/50 hover:text-white transition-colors"
          data-testid="button-close-modal"
        >
          <X size={32} strokeWidth={1} />
        </button>

        <div className="relative z-10 w-full min-h-full flex flex-col items-center justify-center px-6 py-20">
          <AnimatePresence mode="wait">
            {step <= 2 && (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="text-center"
              >
                <motion.p 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-4 font-bold"
                >
                  {steps[step-1].title}
                </motion.p>
                <h2 className="font-serif text-4xl md:text-6xl text-white mb-16">
                  {steps[step-1].question}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {steps[step-1].options.map((opt) => (
                    <motion.div
                      key={opt.id}
                      onHoverStart={() => setHoveredOption(opt)}
                      onHoverEnd={() => setHoveredOption(null)}
                      onClick={() => setStep(step + 1)}
                      whileHover={{ scale: 1.05 }}
                      className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer border border-white/5 transition-all duration-500 hover:border-[#D4AF37]/50"
                      data-testid={`option-${opt.id}`}
                    >
                      <img 
                        src={opt.image} 
                        alt={opt.title}
                        className="w-full h-full object-cover brightness-50 transition-all duration-700 group-hover:brightness-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-8 left-0 right-0 text-center">
                        <p className="text-white font-serif text-2xl tracking-wide">{opt.title}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="text-center w-full max-w-4xl"
              >
                <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">
                  What is the scale of your vision?
                </h2>
                
                <div className="flex flex-col gap-6 md:gap-8 items-center justify-center mt-8 md:mt-12">
                  {budgetOptions.map((opt) => (
                    <div 
                      key={opt.id}
                      className="group cursor-pointer text-center"
                      onClick={() => setStep(4)}
                      data-testid={`budget-option-${opt.id}`}
                    >
                      <div className="text-3xl md:text-4xl lg:text-5xl font-serif text-white/20 transition-all duration-700 ease-out group-hover:text-[#d4af37] group-hover:scale-105">
                        {opt.main}
                      </div>
                      <div className="opacity-0 translate-y-2 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:translate-y-0 text-gray-400 text-xs md:text-sm tracking-[0.2em] uppercase mt-2">
                        {opt.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <div className="flex flex-col items-center gap-8">
                  <div className="relative w-24 h-24">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 border-t-2 border-[#D4AF37] rounded-full"
                    />
                    <Sparkles className="absolute inset-0 m-auto text-[#D4AF37] animate-pulse" size={32} />
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={processingIdx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-white/70 font-serif text-2xl md:text-3xl italic"
                    >
                      {processingMessages[processingIdx]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step-5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-4xl mx-auto"
              >
                <div className="bg-[#111111] border border-white/10 p-12 md:p-16 rounded-3xl relative overflow-hidden shadow-2xl">
                  {/* Subtle Grain Overlay */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-12">
                      <div>
                        <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-4 font-bold">Confidential Access</p>
                        <h2 className="font-serif text-4xl md:text-6xl text-white">Your Private <br />Dossier Ready</h2>
                      </div>
                      <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-6 py-2 rounded-full">
                        <span className="text-[#D4AF37] text-sm font-bold tracking-widest uppercase">98% Match</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                      {[1, 2].map((i) => (
                        <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-white/5 group">
                          <img 
                            src={i === 1 ? "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80" : "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80"}
                            className="w-full h-full object-cover blur-md opacity-40 grayscale"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-black/60 backdrop-blur-md px-6 py-3 border border-white/10 rounded-full">
                              <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase font-bold">Encrypted Portfolio</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => setStep(6)}
                      className="w-full py-6 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-full text-xs tracking-[0.3em] uppercase font-bold transition-all hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] flex items-center justify-center gap-3"
                      data-testid="button-view-full-dossier"
                    >
                      View Full Dossier <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 6 && (
              <motion.div
                key="step-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-xl mx-auto text-center"
              >
                <h2 className="font-serif text-4xl md:text-5xl text-[#d4af37] mb-6">
                  Unlock Your Dossier
                </h2>
                <p className="text-white/60 text-lg md:text-xl font-serif mb-12 leading-relaxed">
                  Due to the extreme exclusivity of these off-market assets, this portfolio is encrypted. 
                  Please provide your details to receive the unredacted files from a Senior Director.
                </p>

                <form onSubmit={handleLeadSubmit} className="flex flex-col gap-8">
                  <div className="flex flex-col gap-2">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: null });
                      }}
                      className={`bg-transparent border-b ${errors.name ? 'border-red-400/50' : 'border-white/20'} focus:border-[#d4af37] outline-none text-white text-center pb-2 text-xl md:text-2xl font-serif placeholder:text-white/10 transition-colors`}
                    />
                    {errors.name && <span className="text-red-400/80 text-sm mt-1">{errors.name}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className={`flex items-end border-b ${errors.phone ? 'border-red-400/50' : 'border-white/20'} focus-within:border-[#d4af37] transition-colors pb-2`}>
                      <div className="relative group min-w-[140px]">
                        <select
                          value={formData.countryCode}
                          onChange={(e) => setFormData({ ...formData, countryCode: e.target.value })}
                          className="w-full bg-transparent text-white/60 text-xl md:text-2xl font-serif outline-none cursor-pointer appearance-none pr-4 hover:text-[#d4af37] transition-colors"
                        >
                          {globalCountryCodes.map((c) => (
                            <option key={`${c.label}-${c.code}`} value={c.code} className="bg-[#111111] text-white">
                              {c.flag} {c.label} ({c.code})
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        type="tel"
                        placeholder="Private Contact Number"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: null });
                        }}
                        className="flex-1 bg-transparent outline-none text-white text-left pl-4 text-xl md:text-2xl font-serif placeholder:text-white/10"
                      />
                    </div>
                    {errors.phone && <span className="text-red-400/80 text-sm mt-1">{errors.phone}</span>}
                  </div>
                  
                  <button 
                    type="submit"
                    className="mt-8 py-6 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-full text-xs tracking-[0.3em] uppercase font-bold transition-all hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(212,175,55,0.4)]"
                    data-testid="button-request-access"
                  >
                    REQUEST PRIVATE ACCESS
                  </button>
                </form>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div
                key="step-7"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl mx-auto text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full flex items-center justify-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200 }}
                  >
                    <Sparkles className="text-[#d4af37]" size={40} />
                  </motion.div>
                </div>
                
                <h2 className="font-serif text-3xl md:text-4xl text-white mb-6">
                  Request Received
                </h2>
                <p className="text-white/60 text-lg font-serif mb-12 leading-relaxed italic">
                  "A Senior Partner from the Helaleh Private Office will contact you shortly to securely deliver your bespoke portfolio."
                </p>

                <button 
                  onClick={onClose}
                  className="px-12 py-4 border border-white/20 text-white/50 rounded-full text-xs tracking-[0.2em] uppercase hover:text-white hover:border-white transition-all"
                  data-testid="button-close-success"
                >
                  Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
