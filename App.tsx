import React, { useState } from 'react';
import PlannerForm from './components/PlannerForm';
import ItineraryView from './components/ItineraryView';
import { AppState, TravelVibe, TripItinerary } from './types';
import { generateTripItinerary } from './services/gemini';
import { Plane, Map as MapIcon, Heart } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    view: 'LANDING',
    tripData: null,
    destinationInput: '',
    daysInput: 3,
    budgetInput: 'Moderate',
    vibeInput: TravelVibe.BALANCED
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const result = await generateTripItinerary(
        state.destinationInput,
        state.daysInput,
        state.budgetInput,
        state.vibeInput
      );
      setState(prev => ({ ...prev, tripData: result, view: 'ITINERARY' }));
    } catch (error) {
      console.error(error);
      alert("Failed to generate itinerary. Please check your API Key or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setState(prev => ({ ...prev, view: 'PLANNER' }));
  };

  const startPlanning = () => {
      setState(prev => ({ ...prev, view: 'PLANNER' }));
  }

  // --- Views ---

  const renderLanding = () => (
    <div className="min-h-screen bg-white flex flex-col">
       <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
           <div className="flex items-center gap-2 font-bold text-2xl text-slate-800">
               <div className="bg-primary-600 text-white p-2 rounded-lg">
                   <Plane className="h-6 w-6" />
               </div>
               WanderFlow
           </div>
           <button onClick={startPlanning} className="text-sm font-semibold text-slate-600 hover:text-primary-600">Get Started</button>
       </nav>

       <main className="flex-1 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto pb-20">
           <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
               <Heart className="h-4 w-4 fill-current" />
               Supporting Local Economies
           </div>
           <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
               Travel Deeper.<br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-600">Discover Hidden Gems.</span>
           </h1>
           <p className="text-xl text-slate-500 mb-10 max-w-2xl leading-relaxed">
               WanderFlow uses AI to build personalized itineraries that balance famous landmarks with authentic local businesses, ensuring a better experience for you and the community.
           </p>
           <button 
            onClick={startPlanning}
            className="group relative px-8 py-4 bg-slate-900 text-white text-lg font-bold rounded-2xl overflow-hidden shadow-2xl transition-transform hover:-translate-y-1"
           >
               <span className="relative z-10 flex items-center gap-2">Start Planning Now <MapIcon className="h-5 w-5"/></span>
               <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
           </button>
           
           <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full text-left">
               {[
                   { title: "Smart Dispersion", desc: "We guide you to amazing spots just off the beaten path to avoid crowds." },
                   { title: "Local Impact", desc: "Every itinerary includes locally owned businesses to support the economy." },
                   { title: "Visual AI", desc: "Preview your destination with AI-generated imagery before you go." }
               ].map((item, i) => (
                   <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                       <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                       <p className="text-sm text-slate-500">{item.desc}</p>
                   </div>
               ))}
           </div>
       </main>
    </div>
  );

  const renderPlanner = () => (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <PlannerForm
        destination={state.destinationInput}
        setDestination={(v) => setState(s => ({ ...s, destinationInput: v }))}
        days={state.daysInput}
        setDays={(v) => setState(s => ({ ...s, daysInput: v }))}
        budget={state.budgetInput}
        setBudget={(v) => setState(s => ({ ...s, budgetInput: v }))}
        vibe={state.vibeInput}
        setVibe={(v) => setState(s => ({ ...s, vibeInput: v }))}
        onSubmit={handleGenerate}
        isLoading={isLoading}
      />
    </div>
  );

  return (
    <>
      {state.view === 'LANDING' && renderLanding()}
      {state.view === 'PLANNER' && renderPlanner()}
      {state.view === 'ITINERARY' && state.tripData && (
        <ItineraryView data={state.tripData} onBack={handleBack} />
      )}
    </>
  );
};

export default App;