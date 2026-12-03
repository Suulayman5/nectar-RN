import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '../../../components/Button';
import { useAuth } from '../../../context/AuthContext';
import type { AuthStackParamList } from '../../../routes/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Signup'>;

export default function SignupScreen({ navigation }: Props) {
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      await signup({ name: name.trim(), email: email.trim(), password });
    } catch (error) {
      Alert.alert('Unable to create account', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerClassName="flex-grow justify-center px-6 py-9" keyboardShouldPersistTaps="handled">
        <Text className="mb-2 text-[30px] font-bold text-[#181722]">Create account</Text>
        <Text className="mb-5 text-base text-[#7C7C7C]">Join us for fresh groceries</Text>
        <Text className="mt-3 text-sm font-semibold text-[#181722]">Full name</Text>
        <TextInput
          autoComplete="name"
          onChangeText={setName}
          placeholder="Your name"
          placeholderTextColor="#A0A0A0"
          className="border-b border-[#E2E2E2] py-3 text-base text-[#181722]"
          value={name}
        />
        <Text className="mt-3 text-sm font-semibold text-[#181722]">Email</Text>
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
        <Text className="mt-3 text-sm font-semibold text-[#181722]">Password</Text>
        <TextInput
          autoComplete="new-password"
          onChangeText={setPassword}
          placeholder="At least 8 characters"
          placeholderTextColor="#A0A0A0"
          secureTextEntry
          className="border-b border-[#E2E2E2] py-3 text-base text-[#181722]"
          value={password}
        />
        <Text className="my-4 text-[13px] leading-[19px] text-[#7C7C7C]">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </Text>
        <Button
          title="Create Account"
          fullWidth
          loading={loading}
          disabled={!name.trim() || !email.trim() || password.length < 8}
          onPress={submit}
        />
        <Text className="mt-5 text-center text-[#555555]">
          Already have an account?{' '}
          <Text className="font-bold text-[#53B175]" onPress={() => navigation.navigate('Login')}>
            Log in
          </Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
