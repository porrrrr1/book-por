import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, SafeAreaView, ActivityIndicator } from 'react-native';
import { getMyHistory } from '../api/books';
import { Clock, CheckCircle } from 'lucide-react-native';

export default function HistoryScreen() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const data = await getMyHistory();
            setHistory(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => {
        const isReturned = !!item.return_date;
        return (
            <View className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm flex-row items-center">
                <View className={`w-10 h-10 rounded-full mr-4 items-center justify-center ${isReturned ? 'bg-green-100' : 'bg-yellow-100'}`}>
                    {isReturned ? <CheckCircle size={20} color="#16a34a" /> : <Clock size={20} color="#ca8a04" />}
                </View>
                <View className="flex-1">
                    <Text className="font-bold text-gray-900 text-base">{item.Book.title}</Text>
                    <Text className="text-gray-500 text-xs mt-1">
                        ยืมเมื่อ: {new Date(item.borrow_date).toLocaleDateString()}
                    </Text>
                    {isReturned && (
                        <Text className="text-green-600 text-xs">
                            คืนเมื่อ: {new Date(item.return_date).toLocaleDateString()}
                        </Text>
                    )}
                </View>
                <View className={`px-2 py-1 rounded-md ${isReturned ? 'bg-green-50' : 'bg-yellow-50'}`}>
                    <Text className={`text-xs font-bold ${isReturned ? 'text-green-700' : 'text-yellow-700'}`}>
                        {isReturned ? 'คืนแล้ว' : 'กำลังยืม'}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-4 bg-white border-b border-gray-200">
                <Text className="text-xl font-bold text-gray-800">ประวัติการยืมของฉัน</Text>
            </View>
            {loading ? (
                <ActivityIndicator size="large" className="mt-10" color="#22c55e" />
            ) : (
                <FlatList
                    data={history}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.borrow_id.toString()}
                    contentContainerStyle={{ padding: 16 }}
                />
            )}
        </SafeAreaView>
    );
}
