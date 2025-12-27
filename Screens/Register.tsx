import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LanguageContext } from '../Contexts/LanguageContext';
import { User, Eye, EyeSlash, Call, Profile } from 'iconsax-react-native';

const Logo = require('../assets/Images/sinup.png');

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const Register = ({ navigation }: Props) => {
  const { t } = useContext(LanguageContext);

  // Form State
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // UI State
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);

  const handleRegister = () => {
    // Logic for registration
    console.log({ fullName, username, mobile, password });
    navigation.navigate('Otp');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="px-6 py-8">
            
            {/* Top Content */}
            <View className="ml-[5%] items-center mb-6">
              <Image source={Logo} className="w-40 h-40" resizeMode="contain" />
              <View className="self-start w-full">
                <Text className="mt-4 text-4xl font-bold text-black">{t('register')}</Text>
                <View className="w-[40%] rounded-xl h-1.5 bg-primary my-3" />
              </View>
            </View>

            {/* Input Fields Container */}
            <View className="gap-y-4">
              
              {/* Full Name */}
              <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-1 bg-gray-50">
                <Profile size="24" color="#555555" variant="Outline" />
                <TextInput
                  placeholder={t('fullName')}
                  className="flex-1 h-12 ml-3 text-lg text-black"
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>

              {/* Username */}
              <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-1 bg-gray-50">
                <User size="24" color="#555555" variant="Outline" />
                <TextInput
                  placeholder={t('username')}
                  className="flex-1 h-12 ml-3 text-lg text-black"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>

              {/* Mobile Number */}
              <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-1 bg-gray-50">
                <Call size="24" color="#555555" variant="Outline" />
                <TextInput
                  placeholder={t('mobileNumber')}
                  className="flex-1 h-12 ml-3 text-lg text-black"
                  value={mobile}
                  onChangeText={setMobile}
                  keyboardType="phone-pad"
                />
              </View>

              {/* Password */}
              <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-1 bg-gray-50">
                <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                  {isPasswordVisible ? <EyeSlash size="24" color="#555555" /> : <Eye size="24" color="#555555" />}
                </TouchableOpacity>
                <TextInput
                  placeholder={t('password')}
                  className="flex-1 h-12 ml-3 text-lg text-black"
                  secureTextEntry={!isPasswordVisible}
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              {/* Confirm Password */}
              <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-1 bg-gray-50">
                <TouchableOpacity onPress={() => setIsConfirmVisible(!isConfirmVisible)}>
                  {isConfirmVisible ? <EyeSlash size="24" color="#555555" /> : <Eye size="24" color="#555555" />}
                </TouchableOpacity>
                <TextInput
                  placeholder={t('confirmPassword')}
                  className="flex-1 h-12 ml-3 text-lg text-black"
                  secureTextEntry={!isConfirmVisible}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>
            </View>

            {/* Action Button & Footer */}
            <View className="mt-10">
              <TouchableOpacity
                onPress={handleRegister}
                className="bg-primary py-4 rounded-xl shadow-lg"
                activeOpacity={0.8}
              >
                <Text className="text-white text-xl font-semibold text-center">{t('register')}</Text>
              </TouchableOpacity>

              <View className="flex-row justify-center mt-6 items-center">
                <Text className="text-gray-500 text-lg">{t('haveAccount')}</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text className="text-primary text-lg font-bold ml-1">{t('Login')}</Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Register;