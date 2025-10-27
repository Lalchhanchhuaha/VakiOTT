import { StatusBar,Text, useColorScheme, View } from 'react-native';
import './global.css';
import RootRouter from './app/routes/RootRouter';
import { useEffect } from 'react';
import firestore from '@react-native-firebase/firestore';

function App() {
  useEffect(() => {
    // Test Firebase connection on app start
    console.log('🔥 App.tsx: Testing Firebase initialization...');
    try {
      const app = firestore().app;
      console.log('🔥 App.tsx: Firebase app initialized:', app.name);
    } catch (error) {
      console.error('🔥 App.tsx: Firebase initialization failed:', error);
    }
  }, []);

  return (
   <>
    <RootRouter />
   </>
  );
}



export default App;