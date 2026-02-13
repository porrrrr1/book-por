import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { getMyHistory, returnBook } from '../api/books';
import { Book, Check } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useSweetAlert } from '../context/SweetAlertContext';

export default function ReturnScreen() {
    const [borrows, setBorrows] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigation = useNavigation();
    const sweetAlert = useSweetAlert();

    useEffect(() => {
        fetchBorrows();
    }, []);

    const fetchBorrows = async () => {
        setLoading(true);
        try {
            const data = await getMyHistory();
            // Filter actively borrowed books (return_date is null)
            const active = data.filter(b => !b.return_date);
            setBorrows(active);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleReturn = async (borrowId) => {
        try {
            await returnBook(borrowId);
            sweetAlert.fire({
                title: 'สำเร็จ',
                text: 'คืนหนังสือเรียบร้อยแล้ว!',
                icon: 'success',
                confirmButtonText: 'ตกลง'
            });
            fetchBorrows(); // Refresh list
        } catch (e) {
            sweetAlert.fire({
                title: 'ข้อผิดพลาด',
                text: 'ไม่สามารถคืนหนังสือได้',
                icon: 'error',
                confirmButtonText: 'ตกลง'
            });
        }
    };

    const renderItem = ({ item }) => (
        <View className="bg-white rounded-2xl p-4 mb-3 border border-orange-100 shadow-sm flex-row items-center">
            <View className="w-12 h-16 bg-orange-100 rounded-lg mr-4 items-center justify-center">
                <Book size={24} color="#f97316" />
            </View>
            <View className="flex-1">
                <Text className="font-bold text-gray-900 text-lg">{item.Book.title}</Text>
                <Text className="text-gray-500 mb-2">ยืมเมื่อ: {new Date(item.borrow_date).toLocaleDateString()}</Text>

                <TouchableOpacity
                    onPress={() => handleReturn(item.borrow_id)}
                    className="bg-orange-500 self-start px-4 py-2 rounded-full flex-row items-center"
                >
                    <Text className="text-white text-xs font-bold mr-1">คืน</Text>
                    <Check size={12} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 bg-white border-b border-gray-200">
                <Text className="text-xl font-bold text-gray-800">หนังสือที่กำลังยืม</Text>
            </View>
            {loading ? (
                <ActivityIndicator size="large" className="mt-10" color="#f97316" />
            ) : (
                <FlatList
                    data={borrows}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.borrow_id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">คุณไม่มีหนังสือที่กำลังยืม</Text>}
                />
            )}
        </SafeAreaView>
    );
}
