import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, SafeAreaView, ActivityIndicator } from 'react-native';
import { getAllBooks } from '../api/books';
import { Book } from 'lucide-react-native';

export default function AdminBookListScreen() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const data = await getAllBooks();
            setBooks(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm flex-row items-center">
            <View className="w-12 h-16 bg-blue-100 rounded-lg mr-4 items-center justify-center">
                <Book size={24} color="#3b82f6" />
            </View>
            <View className="flex-1">
                <Text className="font-bold text-gray-900 text-lg">{item.title}</Text>
                <Text className="text-gray-500 mb-1">แต่งโดย {item.author}</Text>
                <View className={`self-start px-2 py-1 rounded-full ${item.status === 'available' ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Text className={`text-xs font-bold ${item.status === 'available' ? 'text-green-700' : 'text-red-700'}`}>
                        {item.status === 'available' ? 'ว่าง' : 'ถูกยืม'}
                    </Text>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 bg-white border-b border-gray-200">
                <Text className="text-xl font-bold text-gray-800">จัดการหนังสือ</Text>
            </View>
            {loading ? (
                <ActivityIndicator size="large" className="mt-10" color="#4f46e5" />
            ) : (
                <FlatList
                    data={books}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.book_id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                />
            )}
        </SafeAreaView>
    );
}
