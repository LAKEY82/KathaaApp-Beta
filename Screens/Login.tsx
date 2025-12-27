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
import { User, Eye, EyeSlash } from 'iconsax-react-native';

const Logo = require('../assets/Images/login.png');

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const Login = ({ navigation }: Props) => {
  const { t } = useContext(LanguageContext);
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleLogin = () => {
    console.log("Logging in with:", username, password);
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
          <View className="flex-1 px-6 justify-around py-10">
            
            {/* Top Content */}
            <View className="ml-[5%]">
              <Image source={Logo} className="w-48 h-48" resizeMode="contain" />
              <Text className="mt-4 text-4xl font-bold text-black">{t('welcome')}</Text>
              <View className="w-[40%] rounded-xl h-1.5 bg-primary my-3" />
              <Text className="text-xl text-gray-400">{t('lestlogin')}</Text>
            </View>

            {/* Input Fields Container */}
            <View className="gap-y-5 my-10">
              {/* Username Input */}
              <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-1 bg-gray-50">
                <User size="28" color="#555555" variant="Outline" />
                <TextInput
                  placeholder={t('username')}
                  className="flex-1 h-14 ml-3 text-lg text-black"
                  value={username}
                  onChangeText={setUsername}
                  autoCapitalize="none"
                />
              </View>

              {/* Password Input */}
              <View className="flex-row items-center border border-gray-200 rounded-2xl px-4 py-1 bg-gray-50">
                <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                  {isPasswordVisible ? (
                    <EyeSlash size="28" color="#555555" variant="Outline" />
                  ) : (
                    <Eye size="28" color="#555555" variant="Outline" />
                  )}
                </TouchableOpacity>
                <TextInput
                  placeholder={t('password')}
                  className="flex-1 h-14 ml-3 text-lg text-black"
                  secureTextEntry={!isPasswordVisible}
                  value={password}
                  onChangeText={setPassword}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Action Button & Sign Up Link */}
            <View>
              <TouchableOpacity
                onPress={handleLogin}
                className="bg-primary py-4 rounded-xl shadow-lg"
                activeOpacity={0.8}
              >
                <Text className="text-white text-xl font-semibold text-center">{t('next')}</Text>
              </TouchableOpacity>

              {/* Added Sign Up Link Here */}
              <View className="flex-row justify-center mt-6 items-center">
                <Text className="text-gray-500 text-lg">
                  {t('noAccount')} {/* Ensure this key is in your translation file */}
                </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                  <Text className="text-primary text-lg font-bold ml-1">
                    {t('signup')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;