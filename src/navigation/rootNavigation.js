import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SplashScreen from '../screens/SplashScreen';
import AuthStack from './AuthStack';
import AppTabs from './BottomTabs';

export default function RootNavigator() {
    const [isLoading, setIsLoading] = useState(true);
    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false); // simulate async token check
        }, 1000);
    }, []);

    if (isLoading) return <SplashScreen />;

    console.log("isLoggedIn",isLoggedIn)

    return (
        <NavigationContainer>
            {isLoggedIn ? <AppTabs /> : <AuthStack />}
        </NavigationContainer>
    );
}
