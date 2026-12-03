import React, { useEffect } from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

const logo = require('../../../assets/images/fullLogo.png');

export default function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    const timeout = setTimeout(() => navigation.replace('Welcome'), 2000);
    return () => clearTimeout(timeout);
  }, [navigation]);

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-[#53B175]">
      <View className="items-center">
        <Image source={logo} className="h-24 w-[297px]" resizeMode="contain" />
      </View>
    </SafeAreaView>
  );
}
