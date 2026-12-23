import { AppText } from "../components/ui/AppText";
import { View } from 'react-native';
import { router } from 'expo-router';
import ScreenContainer from '@/components/ui/screen-container';
import AppButton from '@/components/ui/app-button';

export default function ShareScreen() {
  return (
    <ScreenContainer>
      <View style={{padding: 20, gap: 16}}>
        <AppText style={{fontSize: 24, fontWeight: '600'}}>Share With My Doctor</AppText>
        <AppText>Choose which information to review and share. Only share with a trusted recipient.</AppText>
        <AppButton title="Review assessments" onPress={() => router.push('/track/storage/review')} />
        <AppButton title="Review health records" onPress={() => router.push('/health/records')} />
        <AppButton title="Back" variant="secondary" onPress={() => router.back()} />
      </View>
    </ScreenContainer>
  );
}