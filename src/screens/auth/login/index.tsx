import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '../../../components/Button';
import { useAuth } from '../../../context/AuthContext';
import type { AuthStackParamList } from '../../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (error) {
      Alert.alert('Unable to sign in', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerClassName="flex-grow justify-center gap-4 p-6" keyboardShouldPersistTaps="handled">
        <Text className="text-[30px] font-bold text-[#181722]">Log in</Text>
        <Text className="text-base text-[#7C7C7C]">Enter your email and password</Text>
        <View className="my-3.5 gap-2">
          <Text className="mt-2 text-sm font-semibold text-[#181722]">Email</Text>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor="#A0A0A0"
            className="border-b border-[#E2E2E2] py-3 text-base text-[#181722]"
            value={email}
          />
          <Text className="mt-2 text-sm font-semibold text-[#181722]">Password</Text>
          <TextInput
            autoComplete="password"
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#A0A0A0"
            secureTextEntry
            className="border-b border-[#E2E2E2] py-3 text-base text-[#181722]"
            value={password}
          />
        </View>
        <Button
          title="Log In"
          fullWidth
          loading={loading}
          disabled={!email.trim() || !password}
          onPress={submit}
        />
        <Text className="mt-3 text-center text-[#555555]">
          Don’t have an account?{' '}
          <Text className="font-bold text-[#53B175]" onPress={() => navigation.navigate('Signup')}>
            Sign up
          </Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
