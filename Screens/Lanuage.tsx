// Screens/Language.tsx
import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LanguageContext } from '../Contexts/LanguageContext';

// Keep 'Lanuage' to match your RootStackParamList
type Props = NativeStackScreenProps<RootStackParamList, 'Lanuage'>;

const Logo = require('../assets/Images/lan.png');

const Lanuage = ({ navigation }: Props) => {
  const { setLanguage, t } = useContext(LanguageContext);

  const selectLanguage = (code: string) => {
    setLanguage(code);
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 justify-around">
        {/* Top Content */}
        <View className="ml-[5%] mt-10">
          <Image source={Logo} className="w-64 h-64" resizeMode="contain" />
          <Text className="mt-8 text-4xl font-bold text-black">{t('welcome')}</Text>
          <View className="w-[50%] rounded-xl h-1.5 bg-primary my-4" />
          <Text className="text-2xl text-gray-400 leading-8">{t('selectLanguage')}</Text>
        </View>

        {/* Buttons */}
        <View>
          <TouchableOpacity
            className="bg-primary py-4 rounded-xl mb-5"
            activeOpacity={0.8}
            onPress={() => selectLanguage('si')}
          >
            <Text className="text-white text-2xl font-semibold text-center">{t('sinhala')}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-primary py-4 rounded-xl mb-5"
            activeOpacity={0.8}
            onPress={() => selectLanguage('en')}
          >
            <Text className="text-white text-2xl font-semibold text-center">{t('english')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Lanuage;