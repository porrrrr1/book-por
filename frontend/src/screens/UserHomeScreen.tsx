import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { BookOpen, Repeat, History, LogOut, Search } from 'lucide-react-native';

export default function UserHomeScreen() {
    const { user, logout } = useAuth();
    const navigation = useNavigation();

    const menuItems = [
        { title: 'หนังสือที่ยืม (คืน)', icon: Repeat, screen: 'Return', color: 'bg-orange-100', iconColor: '#f97316' },
        { title: 'ยืมหนังสือ', icon: Search, screen: 'Borrow', color: 'bg-blue-100', iconColor: '#3b82f6' },
        { title: 'หนังสือทั้งหมด', icon: BookOpen, screen: 'BookList', color: 'bg-purple-100', iconColor: '#a855f7' },
        { title: 'ประวัติการยืม', icon: History, screen: 'History', color: 'bg-green-100', iconColor: '#22c55e' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="px-6 pt-6 pb-4 border-b border-gray-100">
                <View className="flex-row justify-between items-center">
                    <View>
                        <Text className="text-gray-500 text-sm">ยินดีต้อนรับ,</Text>
                        <Text className="text-2xl font-bold text-gray-900">{user?.full_name || user?.username}</Text>
                    </View>
                    <TouchableOpacity onPress={logout} className="bg-gray-100 p-2 rounded-full">
                        <LogOut size={20} color="#ef4444" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <Text className="text-lg font-bold text-gray-800 mb-4">หน้าหลัก</Text>

                <View className="flex-row flex-wrap justify-between">
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => navigation.navigate(item.screen)}
                            className={`${item.color} w-[48%] aspect-square rounded-3xl p-4 justify-between mb-4 shadow-sm`}
                        >
                            <View className="bg-white/80 w-10 h-10 rounded-full items-center justify-center self-start">
                                <item.icon size={20} color={item.iconColor} />
                            </View>
                            <Text className="font-bold text-gray-800 text-lg leading-6">{item.title}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View className="mt-6 bg-indigo-600 rounded-3xl p-6 shadow-lg shadow-indigo-300">
                    <Text className="text-white font-bold text-xl mb-2">เกร็ดความรู้</Text>
                    <Text className="text-indigo-100">การอ่านหนังสือเป็นประจำช่วยลดความเครียดและเพิ่มความจำ</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
