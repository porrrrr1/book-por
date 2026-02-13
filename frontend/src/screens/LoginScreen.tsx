import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { Mail, Lock, LogIn } from 'lucide-react-native';
import { useSweetAlert } from '../context/SweetAlertContext';

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigation = useNavigation();
    const sweetAlert = useSweetAlert();

    const handleLogin = async () => {
        try {
            await login(username, password);
        } catch (e) {
            sweetAlert.fire({
                title: 'เข้าสู่ระบบล้มเหลว',
                text: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',
                icon: 'error',
                confirmButtonText: 'ลองอีกครั้ง'
            });
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50 justify-center px-6">
            <View className="mb-10">
                <Text className="text-4xl font-bold text-indigo-600 mb-2">ยินดีต้อนรับ</Text>
                <Text className="text-gray-500 text-lg">ลงชื่อเข้าใช้เพื่อเริ่มต้นใช้งาน</Text>
            </View>

            <View className="space-y-4">
                <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                    <Mail color="#6366f1" size={20} />
                    <TextInput
                        className="flex-1 ml-3 text-gray-700 text-base"
                        placeholder="ชื่อผู้ใช้"
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                    />
                </View>

                <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                    <Lock color="#6366f1" size={20} />
                    <TextInput
                        className="flex-1 ml-3 text-gray-700 text-base"
                        placeholder="รหัสผ่าน"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                </View>

                <TouchableOpacity
                    onPress={handleLogin}
                    className="bg-indigo-600 rounded-2xl py-4 shadow-lg shadow-indigo-200 flex-row justify-center items-center mt-4"
                >
                    <Text className="text-white font-bold text-lg mr-2">เข้าสู่ระบบ</Text>
                    <LogIn color="white" size={20} />
                </TouchableOpacity>

                <View className="flex-row justify-center mt-6">
                    <Text className="text-gray-500">ยังไม่มีบัญชี? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                        <Text className="text-indigo-600 font-bold">สมัครสมาชิก</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
