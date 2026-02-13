import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { getAllBooks, borrowBook } from '../api/books';
import { Book, Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useSweetAlert } from '../context/SweetAlertContext';

export default function BorrowScreen() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation();
    const sweetAlert = useSweetAlert();

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        setLoading(true);
        try {
            const data = await getAllBooks();
            setBooks(data.filter(b => b.status === 'available'));
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleBorrow = async (bookId) => {
        try {
            await borrowBook(bookId);
            sweetAlert.fire({
                title: 'สำเร็จ',
                text: 'ยืมหนังสือเรียบร้อยแล้ว!',
                icon: 'success',
                confirmButtonText: 'ตกลง'
            });
            fetchBooks();
        } catch (e) {
            sweetAlert.fire({
                title: 'ข้อผิดพลาด',
                text: 'ไม่สามารถยืมหนังสือได้',
                icon: 'error',
                confirmButtonText: 'ตกลง'
            });
        }
    };

    const renderItem = ({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm flex-row items-center">
            <View className="w-12 h-16 bg-blue-100 rounded-lg mr-4 items-center justify-center">
                <Book size={24} color="#3b82f6" />
            </View>
            <View className="flex-1">
                <Text className="font-bold text-gray-900 text-lg">{item.title}</Text>
                <Text className="text-gray-500 mb-2">by {item.author}</Text>
                <TouchableOpacity
                    onPress={() => handleBorrow(item.book_id)}
                    className="bg-blue-600 self-start px-4 py-2 rounded-full flex-row items-center"
                >
                    <Text className="text-white text-xs font-bold mr-1">ยืม</Text>
                    <Plus size={12} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 bg-white border-b border-gray-200">
                <Text className="text-xl font-bold text-gray-800">ยืมหนังสือที่ว่าง</Text>
            </View>
            {loading ? (
                <ActivityIndicator size="large" className="mt-10" color="#3b82f6" />
            ) : (
                <FlatList
                    data={books}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.book_id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">ไม่มีหนังสือว่างให้ยืม</Text>}
                />
            )}
        </SafeAreaView>
    );
}
