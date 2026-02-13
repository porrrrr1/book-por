import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { User, Lock, Mail, ChevronLeft } from 'lucide-react-native';
import { useSweetAlert } from '../context/SweetAlertContext';

export default function RegisterScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const { register } = useAuth();
    const navigation = useNavigation();
    const sweetAlert = useSweetAlert();

    const handleRegister = async () => {
        try {
            await register(username, password, fullName);
            sweetAlert.fire({
                title: 'สำเร็จ',
                text: 'สร้างบัญชีเรียบร้อย! กรุณาเข้าสู่ระบบ',
                icon: 'success',
                confirmButtonText: 'ตกลง',
                onConfirm: () => navigation.goBack()
            });
        } catch (e) {
            sweetAlert.fire({
                title: 'การลงทะเบียนล้มเหลว',
                text: 'ไม่สามารถสร้างบัญชีได้ ลองใหม่อีกครั้ง',
                icon: 'error',
                confirmButtonText: 'ตกลง'
            });
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="ml-6 mt-4 mb-4 w-10 h-10 bg-white rounded-full justify-center items-center shadow-sm"
            >
                <ChevronLeft color="#374151" size={24} />
            </TouchableOpacity>

            <ScrollView contentContainerStyle={{ paddingHorizontal: 24 }}>
                <View className="mb-8">
                    <Text className="text-3xl font-bold text-gray-900 mb-2">สร้างบัญชีผู้ใช้</Text>
                    <Text className="text-gray-500 text-lg">เข้าร่วมกับเราเพื่อเริ่มอ่านหนังสือ</Text>
                </View>

                <View className="space-y-4">
                    <View className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                        <User color="#6366f1" size={20} />
                        <TextInput
                            className="flex-1 ml-3 text-gray-700 text-base"
                            placeholder="ชื่อ-นามสกุล"
                            value={fullName}
                            onChangeText={setFullName}
                        />
                    </View>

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
                        onPress={handleRegister}
                        className="bg-indigo-600 rounded-2xl py-4 shadow-lg shadow-indigo-200 mt-6"
                    >
                        <Text className="text-white font-bold text-lg text-center">สมัครสมาชิก</Text>
                    </TouchableOpacity>
                </View>

                <View className="flex-row justify-center mt-6 mb-10">
                    <Text className="text-gray-500">มีบัญชีอยู่แล้ว? </Text>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text className="text-indigo-600 font-bold">เข้าสู่ระบบ</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
