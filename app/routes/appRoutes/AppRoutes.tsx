import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainLayout from "../../screens/MainLayout";
import VideoDetailPage from "../../screens/videoDetailPage/VideoDetailPage";
import SearchPage from "../../screens/search/SearchPage";
import MenuPage from "../../screens/menu/MenuPage";
import SavedPage from "../../screens/menu/saved/SavedPage";
import ProfileSettingPage from "../../screens/menu/profileSetting/ProfileSettingPage";
import SubscriptionPage from "../../screens/menu/subscription/SubscriptionPage";
import TermsAndConditionsPage from "../../screens/menu/termsAndConditions/TermsAndConditionsPage";
import PrivacyPolicyPage from "../../screens/menu/privacyPolicy/PrivacyPolicyPage";
import RefundPolicyPage from "../../screens/menu/refundPolicy/RefundPolicyPage";
import FAQPage from "../../screens/menu/FAQ/FAQPage";
import ContactUsPage from "../../screens/menu/contactUs/ContactUsPage";
import Logout from "../../screens/menu/logout/Logout";
import LoginPage from "../../screens/authentication/login/LoginPage";
import SignupPage from "../../screens/authentication/signup/SignupPage";
import WelcomePage from "../../screens/authentication/welcome/WelcomePage";
import { useAuth } from "../../contexts/AuthContext";

const Stack = createNativeStackNavigator();

const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Welcome" component={WelcomePage}/>
    <Stack.Screen name="Login" component={LoginPage}/>
    <Stack.Screen name="Signup" component={SignupPage}/>
  </Stack.Navigator>
);

const MainStack = () => (
  <Stack.Navigator
    initialRouteName="Home"
    screenOptions={{ headerShown: false ,
      headerStyle: {
        backgroundColor: '#0A0A0A',
      },
      headerTitleStyle: {
        color: '#fff'
      },
      headerTintColor: '#fff',
      headerTitleAlign: 'center'
    }}
  >
    <Stack.Screen name="Home" component={MainLayout}/>
    <Stack.Screen name="Reels" component={MainLayout}/>
    <Stack.Screen name="Search" component={SearchPage}/>
    <Stack.Screen name="Menu" component={MenuPage}/>
    <Stack.Screen name="Saved" component={SavedPage} options={{ headerShown: true }}/>
    <Stack.Screen name="ProfileSetting" component={ProfileSettingPage} options={{ headerShown: true }}/>
    <Stack.Screen name="Subscription" component={SubscriptionPage} options={{ headerShown: true }}/>
    <Stack.Screen name="TermsAndConditions" component={TermsAndConditionsPage} options={{ headerShown: true }}/>
    <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyPage}/>
    <Stack.Screen name="RefundPolicy" component={RefundPolicyPage} options={{ headerShown: true }}/>
    <Stack.Screen name="FAQ" component={FAQPage}/>
    <Stack.Screen name="ContactUs" component={ContactUsPage} options={{ headerShown: true }}/>
    <Stack.Screen name="Logout" component={Logout}/>
    <Stack.Screen name="VideoDetail" component={VideoDetailPage}/>
  </Stack.Navigator>
);

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();
  
  return isAuthenticated ? <MainStack /> : <AuthStack />;
}

export default AppRoutes;