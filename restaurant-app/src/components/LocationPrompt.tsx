// import { useState } from 'react';
// import { MapPin, X } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Card } from '@/components/ui/card';
// import { useApp } from '@/contexts/AppContext';

// interface LocationPromptProps {
//   onClose: () => void;
// }

// const LocationPrompt = ({ onClose }: LocationPromptProps) => {
//   const { setUserLocation, setIsLocationEnabled } = useApp();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleEnableLocation = () => {
//     setIsLoading(true);
//     setError('');

//     if (!navigator.geolocation) {
//       setError('Geolocation is not supported by your browser');
//       setIsLoading(false);
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setUserLocation({
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         });
//         setIsLocationEnabled(true);
//         setIsLoading(false);
//         onClose();
//       },
//       (err) => {
//         setError('Unable to get your location. Please enable location access.');
//         setIsLoading(false);
//       }
//     );
//   };

//   return (
//     <div className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//       <Card className="max-w-md w-full p-6 animate-slide-up">
//         <div className="flex justify-between items-start mb-4">
//           <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
//             <MapPin className="w-7 h-7 text-primary-foreground" />
//           </div>
//           <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-secondary">
//             <X className="w-5 h-5" />
//           </Button>
//         </div>

//         <h2 className="text-xl font-bold text-foreground">Enable Location</h2>
//         <p className="text-muted-foreground mt-2">
//           Allow SmartDine to access your location to find the best restaurants near you and show accurate distances.
//         </p>

//         {error && (
//           <p className="text-destructive text-sm mt-3">{error}</p>
//         )}

//         <div className="flex gap-3 mt-6">
//           <Button variant="outline" onClick={onClose} className="flex-1">
//             Not Now
//           </Button>
//           <Button 
//             onClick={handleEnableLocation} 
//             disabled={isLoading}
//             className="flex-1 btn-primary-gradient"
//           >
//             {isLoading ? 'Getting Location...' : 'Enable Location'}
//           </Button>
//         </div>
//       </Card>
//     </div>
//   );
// };

// export default LocationPrompt;
