import React from 'react';
import { Image, ImageBackground, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '../../../components/Button';
import type { AuthStackParamList } from '../../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const logo = require('../../../assets/images/carrot.png');
const marketImage = require('../../../assets/images/nigerian_woman_market_portrait.jpg');

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <ImageBackground
      source={marketImage}
      resizeMode="cover"
      className="flex-1">
      <View className="absolute inset-0 bg-black/30" />
      <SafeAreaView className="flex-1">
        <View className="flex-1 items-center justify-between  pb-24">
          <View className="items-center"/>
          <View className="w-full px-12 items-center gap-3.5">
            <Image source={logo} className="h-16 w-42" resizeMode="contain" />
            <View className="items-center px-8">
              <Text className="text-center text-[42px] px-5 pt-4 font-bold text-white">
                Welcome to our store
              </Text>
              <Text className="mb-2.5 text-center text-base text-white">
                Ger your groceries in as fast as one hour
              </Text>
            </View>
            <Button
              title="Get Started"
              size="lg"
              fullWidth
              onPress={() => navigation.navigate('Login')}
            />
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}
