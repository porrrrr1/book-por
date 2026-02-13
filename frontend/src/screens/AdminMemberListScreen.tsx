import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, SafeAreaView, ActivityIndicator } from 'react-native';
import { getAllMembers } from '../api/books';
import { User, Shield } from 'lucide-react-native';

export default function AdminMemberListScreen() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const data = await getAllMembers();
            setMembers(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm flex-row items-center justify-between">
            <View className="flex-row items-center">
                <View className="w-10 h-10 bg-indigo-50 rounded-full items-center justify-center mr-3">
                    <User size={20} color="#4f46e5" />
                </View>
                <View>
                    <Text className="font-bold text-gray-900">{item.full_name}</Text>
                    <Text className="text-gray-500 text-xs">@{item.username}</Text>
                </View>
            </View>
            <View className={`px-2 py-1 rounded-md ${item.role === 'admin' ? 'bg-purple-100' : 'bg-gray-100'}`}>
                <Text className={`text-xs font-bold ${item.role === 'admin' ? 'text-purple-700' : 'text-gray-600'}`}>
                    {item.role === 'admin' ? 'ผู้ดูแลระบบ' : 'สมาชิก'}
                </Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 bg-white border-b border-gray-200">
                <Text className="text-xl font-bold text-gray-800">รายชื่อสมาชิก</Text>
            </View>
            {loading ? (
                <ActivityIndicator size="large" className="mt-10" color="#4f46e5" />
            ) : (
                <FlatList
                    data={members}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.member_id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                />
            )}
        </SafeAreaView>
    );
}
