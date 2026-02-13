import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { Users, PlusCircle, Bookmark, LogOut, BookOpen } from 'lucide-react-native';

export default function AdminHomeScreen() {
    const { user, logout } = useAuth();
    const navigation = useNavigation();

    const menuItems = [
        { title: 'จัดการสมาชิก', icon: Users, screen: 'AdminMemberList', color: 'bg-indigo-100', iconColor: '#4f46e5' },
        { title: 'เพิ่มหนังสือใหม่', icon: PlusCircle, screen: 'AdminAddBook', color: 'bg-green-100', iconColor: '#16a34a' },
        { title: 'หนังสือทั้งหมด', icon: BookOpen, screen: 'AdminBookList', color: 'bg-purple-100', iconColor: '#a855f7' },
        { title: 'รายการยืมที่ยังไม่คืน', icon: Bookmark, screen: 'AdminBorrowedList', color: 'bg-amber-100', iconColor: '#d97706' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="px-6 pt-6 pb-4 border-b border-gray-100 bg-gray-900">
                <View className="flex-row justify-between items-center">
                    <View>
                        <Text className="text-gray-400 text-sm">พอร์ทัลผู้ดูแลระบบ</Text>
                        <Text className="text-2xl font-bold text-white">ผู้ดูแลระบบ</Text>
                    </View>
                    <TouchableOpacity onPress={logout} className="bg-gray-800 p-2 rounded-full">
                        <LogOut size={20} color="#ef4444" />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView contentContainerStyle={{ padding: 24 }}>
                <Text className="text-lg font-bold text-gray-800 mb-4">การจัดการ</Text>

                <View className="flex-col space-y-4">
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => navigation.navigate(item.screen)}
                            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex-row items-center"
                        >
                            <View className={`${item.color} p-3 rounded-xl mr-4`}>
                                <item.icon size={24} color={item.iconColor} />
                            </View>
                            <Text className="font-bold text-gray-800 text-lg flex-1">{item.title}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
