import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from 'App';

const Logo = require('../assets/Images/splash.png');

type SplashNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Splash'
>;

const Splash = () => {
  const navigation = useNavigation<SplashNavigationProp>();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 justify-between">
        {/* Top Content */}
        <View className="ml-[5%] mt-10">
          <Image
            source={Logo}
            className="w-64 h-64"
            resizeMode="contain"
          />

          <Text className="mt-8 text-4xl font-bold text-black">
            Keep Reading You{'\n'}will Fall in Love
          </Text>

          <View className="w-[50%] rounded-xl h-1.5 bg-primary my-4" />

          <Text className="text-2xl text-gray-400 leading-8">
            A library of bite-sized ebooks{'\n'}
            on your finger tips.
          </Text>
        </View>

        {/* Button */}
        <TouchableOpacity
          className="bg-primary py-4 rounded-xl mb-5"
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Lanuage')}
        >
          <Text className="text-white text-base font-semibold text-center">
            Let’s Get Started!
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Splash;
