import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import PlanCard from './components/PlanCard';
import BillingToggle from './components/BillingToggle';
import CurrentSubscription from './components/CurrentSubscription';
import FeaturesSection from './components/FeaturesSection';
import SuccessModal from './components/SuccessModal';
import { plans } from './data';
import { BillingCycle } from './types';

const SubscriptionPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubscribe = (planType: string) => {
    const plan = plans[planType as keyof typeof plans];
    const price = billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly;
    const period = billingCycle === 'monthly' ? 'month' : 'year';
    
    // Show success modal instead of alert
    setShowSuccessModal(true);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <SafeAreaView className="flex-1 bg-[#0A0A0A]">
        {/* Header */}
        {/* <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-800">
          <View className="flex-row items-center">
            <Icon name="card-membership" size={24} color="#89D84F" />
            <Text className="text-white text-xl font-bold ml-2">Subscription</Text>
          </View>
        </View> */}

        {/* Content */}
        <ScrollView className="flex-1 px-4 py-4" showsVerticalScrollIndicator={false}>
          <CurrentSubscription />
          <BillingToggle 
            billingCycle={billingCycle} 
            onToggle={setBillingCycle} 
          />
          
          <Text className="text-white text-xl font-bold mb-4">Choose Your Plan</Text>
          
          {Object.keys(plans).map(planType => (
            <PlanCard
              key={planType}
              planType={planType}
              plan={plans[planType]}
              isSelected={selectedPlan === planType}
              billingCycle={billingCycle}
              onSelect={setSelectedPlan}
              onSubscribe={handleSubscribe}
            />
          ))}
          
          <FeaturesSection />

          {/* Terms and Conditions */}
          <View className="bg-gray-800 rounded-lg p-4 mb-6">
            <Text className="text-gray-400 text-xs text-center leading-5">
              By subscribing, you agree to our Terms of Service and Privacy Policy. 
              Subscriptions automatically renew unless cancelled at least 24 hours before the end of the current period. 
              You can cancel anytime in your account settings.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
      
      {/* Success Modal */}
      <SuccessModal
        visible={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Subscription Activated! 🎉"
        message="Your premium subscription has been activated successfully. You now have unlimited access to all our premium content, 4K streaming, and offline downloads."
      />
    </SafeAreaProvider>
  );
};

export default SubscriptionPage;