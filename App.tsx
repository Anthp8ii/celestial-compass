import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MainLayout } from './components/MainLayout';
import { ChatInterface } from './components/ChatInterface';
import { ZodiacDetailView } from './components/ZodiacDetailView';
import { LoveCompatibility } from './components/LoveCompatibility';
import { DailyTarot } from './components/DailyTarot';
import { CosmicEncyclopedia } from './components/CosmicEncyclopedia';
import { Profile } from './components/Profile';
import { MyNotes } from './components/MyNotes';
import { CosmicVoyage } from './components/CosmicVoyage';
import { TarotSchool } from './components/TarotSchool';
import { DreamJournal } from './components/DreamJournal';
import { Settings } from './components/Settings';
import { NatalChart } from './components/NatalChart';
import { DailyHoroscope } from './components/DailyHoroscope';
import { CosmicCanvas } from './components/CosmicCanvas';
import { VideoOracle } from './components/VideoOracle';
import { OracleSphere } from './components/OracleSphere';
import { RuneCasting } from './components/RuneCasting';
import { NumerologyCalculator } from './components/NumerologyCalculator';
import { AuraReader } from './components/AuraReader';
import { SynastryChart } from './components/SynastryChart';
import { DailyQuests } from './components/DailyQuests';
import { TodayView } from './components/TodayView';
import { CosmicFriends } from './components/CosmicFriends';
import { CosmicQuests } from './components/CosmicQuests';
import { CosmicGameBoard } from './components/CosmicGameBoard';
import { AboutDeveloper } from './components/AboutDeveloper';
import type { ZodiacSign, ChatMessage, FeatureView } from './types';
import { getZodiacSign } from './services/zodiacService';
import { createChat, sendMessage, type LocalChat } from './services/geminiService';
import { ZODIAC_DATA } from './constants';
import { useUser } from './contexts/UserContext';
import { XpToast } from './components/XpToast';
import { XP_VALUES } from './services/gamificationService';
import { InteractiveLoader } from './components/InteractiveLoader';
import { PolicyModal } from './components/PolicyModal';

const App: React.FC = () => {
  const { user, cosmicProfile, firebaseUser, isLoading: isUserLoading, addXp, updateUser } = useUser();
  const [zodiacSign, setZodiacSign] = useState<ZodiacSign | null>(() => {
    try {
      const savedSignName = localStorage.getItem('celestial-compass-selected-sign');
      if (savedSignName) {
        const found = ZODIAC_DATA.find(s => s.name.toLowerCase() === savedSignName.toLowerCase());
        if (found) return found;
      }
    } catch (e) {
      console.warn('Could not read saved sign from localStorage', e);
    }
    return null;
  });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [activeFeature, setActiveFeature] = useState<FeatureView>('today');
  const [isGlobalLoading, setGlobalLoading] = useState<boolean>(false);
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const chatRef = useRef<LocalChat | null>(null);
  
  const hasSelectedSignThisSession = useRef(false);

  // Sync saved sign from user context or cosmicProfile if not yet set in state
  useEffect(() => {
    if (!zodiacSign) {
      const targetSignName = user.zodiacSign || cosmicProfile?.zodiacSign;
      if (targetSignName) {
        const found = ZODIAC_DATA.find(s => s.name.toLowerCase() === targetSignName.toLowerCase());
        if (found) {
          setZodiacSign(found);
        }
      }
    }
  }, [user.zodiacSign, cosmicProfile?.zodiacSign, zodiacSign]);

  const resetState = useCallback(() => {
    setZodiacSign(null);
    try {
      localStorage.removeItem('celestial-compass-selected-sign');
    } catch (e) {}
    updateUser({ zodiacSign: undefined });
    setMessages([]);
    setIsProcessing(false);
    setError('');
    setActiveFeature('today');
    chatRef.current = null;
    setGlobalLoading(false);
    hasSelectedSignThisSession.current = false;
  }, [updateUser]);

  const initializeAppForSign = useCallback((signData: ZodiacSign) => {
    if (!hasSelectedSignThisSession.current) {
        addXp(XP_VALUES.initialSignSelect, 'Beginning your journey', 'initialSignSelect');
        hasSelectedSignThisSession.current = true;
    }
    setZodiacSign(signData);
    try {
      localStorage.setItem('celestial-compass-selected-sign', signData.name);
    } catch (e) {}
    updateUser({
      zodiacSign: signData.name,
      name: user.name || 'Stargazer',
    });
    setActiveFeature('today');
    setError('');
  }, [addXp, user.name, updateUser]);

  const handleDateSubmit = useCallback(async (date: Date) => {
    setGlobalLoading(true);
    setError('');
    await new Promise(res => setTimeout(res, 250)); 

    try {
      const signName = getZodiacSign(date);
      const signData = ZODIAC_DATA.find(s => s.name === signName);
      if (!signData) throw new Error('Could not determine zodiac sign.');
      initializeAppForSign(signData);
    } catch (err) {
      console.error(err);
      setError('Failed to connect with the cosmos. Please try again.');
    } finally {
      setGlobalLoading(false);
    }
  }, [initializeAppForSign]);

  const handleSignSelect = useCallback((signData: ZodiacSign) => {
     setGlobalLoading(true);
     setTimeout(() => {
        initializeAppForSign(signData);
        setGlobalLoading(false);
     }, 200);
  }, [initializeAppForSign]);
  
  const handleNavigation = useCallback((feature: FeatureView) => {
    if (feature === activeFeature) return;

    setIsSidebarCollapsed(true);
    setActiveFeature(feature);
    const contentArea = document.querySelector('.custom-scrollbar');
    if (contentArea) {
      contentArea.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeFeature]);
  
  // Effect to initialize chat when the chat feature is selected for the first time
  useEffect(() => {
    if (activeFeature === 'chat' && zodiacSign && !chatRef.current) {
      const initializeChat = async () => {
        setIsProcessing(true);
        try {
          chatRef.current = createChat(zodiacSign.name);
          
          const initialPrompt = `Please provide my initial personality reading as a ${zodiacSign.name}. Keep it to 3-4 sentences.`;
          const stream = await sendMessage(chatRef.current, initialPrompt);
          
          setMessages([{ role: 'model', content: '' }]);
          let currentMessage = '';
          for await (const chunk of stream) {
              currentMessage += chunk.text;
              setMessages([{ role: 'model', content: currentMessage }]);
          }
        } catch (err) {
          console.error(err);
          setMessages([{ role: 'model', content: "I seem to have lost my cosmic connection. Please start a new chat."}]);
          // Reset chat instance if initialization fails
          chatRef.current = null;
        } finally {
          setIsProcessing(false);
        }
      };
      initializeChat();
    }
  }, [activeFeature, zodiacSign]);


  const handleSendMessage = useCallback(async (message: string) => {
    if (!chatRef.current || !message.trim() || isProcessing) return;

    addXp(XP_VALUES.sendMessage, 'Chat with Guide', 'sendMessage');
    setIsProcessing(true);
    const userMessage: ChatMessage = { role: 'user', content: message };
    
    setMessages(prev => [...prev, userMessage, { role: 'model', content: ''}]);

    try {
        const stream = await sendMessage(chatRef.current, message);
        let currentMessage = '';
        for await (const chunk of stream) {
            currentMessage += chunk.text;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { role: 'model', content: currentMessage };
                return newMessages;
            });
        }
    } catch (err) {
      console.error(err);
      setMessages(prev => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { role: 'model', content: "I seem to have lost my cosmic connection. Please try again." };
        return newMessages;
      });
    } finally {
        setIsProcessing(false);
    }
  }, [isProcessing, addXp]);

  const renderFeature = () => {
    if (!zodiacSign) return null;
    switch (activeFeature) {
      case 'today':
        return <TodayView userSign={zodiacSign} onNavigate={handleNavigation} />;
      case 'detail':
        return <ZodiacDetailView sign={zodiacSign} />;
      case 'chat':
        return <ChatInterface sign={zodiacSign} messages={messages} onSendMessage={handleSendMessage} isProcessing={isProcessing} />;
      case 'compatibility':
        return <LoveCompatibility userSign={zodiacSign} />;
      case 'tarot':
        return <DailyTarot userSign={zodiacSign} />;
      case 'tarotSchool':
        return <TarotSchool />;
      case 'dreamJournal':
        return <DreamJournal userSign={zodiacSign} />;
      case 'encyclopedia':
        return <CosmicEncyclopedia />;
      case 'profile':
        return <Profile onReset={resetState} onNavigate={handleNavigation} />;
      case 'cosmicFriends':
        return <CosmicFriends userSign={zodiacSign} onNavigate={handleNavigation} />;
      case 'cosmicQuests':
        return <CosmicQuests onExit={() => handleNavigation('today')} userSign={zodiacSign} />;
      case 'gameBoard':
        return (
          <CosmicGameBoard
            onNavigateToQuests={() => handleNavigation('cosmicQuests')}
            onExit={() => handleNavigation('today')}
            userSign={zodiacSign}
          />
        );
      case 'notes':
        return <MyNotes />;
      case 'voyage':
        return <CosmicVoyage />;
      case 'settings':
        return <Settings onShowPolicyModal={() => setIsPolicyModalOpen(true)} />;
      case 'natalChart':
        return <NatalChart userSign={zodiacSign} />;
      case 'dailyHoroscope':
        return <DailyHoroscope userSign={zodiacSign} />;
      case 'cosmicCanvas':
        return <CosmicCanvas userSign={zodiacSign} />;
      case 'videoOracle':
        return <VideoOracle />;
      case 'oracleSphere':
        return <OracleSphere />;
      case 'runeCasting':
        return <RuneCasting userSign={zodiacSign} />;
      case 'numerology':
        return <NumerologyCalculator />;
      case 'auraReading':
        return <AuraReader />;
      case 'synastryChart':
        return <SynastryChart userSign={zodiacSign} />;
      case 'dailyQuests':
        return <DailyQuests />;
      case 'aboutDeveloper':
        return <AboutDeveloper />;
      default:
        return <TodayView userSign={zodiacSign} onNavigate={handleNavigation} />;
    }
  };

  // When a user selects their sign, they immediately enter the app and never have to select it again
  const showMainApp = !!zodiacSign;

  if (isUserLoading) {
    return <InteractiveLoader />;
  }

  return (
    <div className="min-h-screen font-sans">
      {isPolicyModalOpen && (
        <PolicyModal
            isInitialSetup={false}
            onClose={() => setIsPolicyModalOpen(false)}
        />
      )}
      {isGlobalLoading && <InteractiveLoader />}
      <Header 
        onReset={resetState} 
        showReset={!!zodiacSign}
        currentSign={zodiacSign}
        onSelectSign={(newSign) => initializeAppForSign(newSign)}
        onNavigate={handleNavigation}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />
      <main>
        {!showMainApp ? (
          <HomePage 
            onDateSubmit={handleDateSubmit} 
            onSignSelect={handleSignSelect} 
            isLoading={isGlobalLoading} 
            error={error}
          />
        ) : (
          <MainLayout 
            sign={zodiacSign} 
            activeFeature={activeFeature} 
            onNavigate={handleNavigation}
            isSidebarCollapsed={isSidebarCollapsed}
            onToggleSidebar={() => setIsSidebarCollapsed(prev => !prev)}
            isMobileMenuOpen={isMobileMenuOpen}
            onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          >
            {renderFeature()}
          </MainLayout>
        )}
      </main>
      
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 py-1.5 text-center">
        <a 
          href="https://devfolio-os-anthony-pate-ii-878607348776.us-west1.run.app/#/ecosystem" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[11px] font-medium text-slate-400 hover:text-teal-400 uppercase tracking-widest transition-colors"
        >
          Explore the Ecosystem
        </a>
      </footer>

      <XpToast />
    </div>
  );
};

export default App;