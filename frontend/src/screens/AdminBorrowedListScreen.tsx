import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, SafeAreaView, ActivityIndicator } from 'react-native';
import { getActiveBorrows } from '../api/books';
import { BookOpen, User } from 'lucide-react-native';

export default function AdminBorrowedListScreen() {
    const [borrows, setBorrows] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBorrows();
    }, []);

    const fetchBorrows = async () => {
        try {
            const data = await getActiveBorrows();
            setBorrows(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 border border-amber-100 shadow-sm">
            <View className="flex-row justify-between mb-2">
                <View className="flex-row items-center">
                    <BookOpen size={16} color="#d97706" />
                    <Text className="font-bold text-gray-800 ml-2">{item.Book.title}</Text>
                </View>
            </View>

            <View className="flex-row items-center border-t border-gray-100 pt-2 mt-1">
                <User size={14} color="#6b7280" />
                <Text className="text-gray-500 text-sm ml-2">ยืมโดย: </Text>
                <Text className="font-bold text-gray-700">{item.Member.full_name} (@{item.Member.username})</Text>
            </View>

            <Text className="text-gray-400 text-xs mt-2 self-end">
                วันที่: {new Date(item.borrow_date).toLocaleDateString()}
            </Text>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 bg-white border-b border-gray-200">
                <Text className="text-xl font-bold text-gray-800">รายการยืมที่ยังไม่คืน</Text>
            </View>
            {loading ? (
                <ActivityIndicator size="large" className="mt-10" color="#d97706" />
            ) : (
                <FlatList
                    data={borrows}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.borrow_id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่พบรายการยืมที่ยังไม่คืน</Text>}
                />
            )}
        </SafeAreaView>
    );
}
