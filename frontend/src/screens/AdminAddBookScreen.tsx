import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { addBook } from '../api/books';
import { useNavigation } from '@react-navigation/native';
import { BookOpen, User, Save } from 'lucide-react-native';
import { useSweetAlert } from '../context/SweetAlertContext';

export default function AdminAddBookScreen() {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const navigation = useNavigation();
    const sweetAlert = useSweetAlert();

    const handleAdd = async () => {
        if (!title || !author) {
            sweetAlert.fire({
                title: 'ข้อผิดพลาด',
                text: 'กรุณากรอกข้อมูลให้ครบถ้วน',
                icon: 'warning',
                confirmButtonText: 'ตกลง'
            });
            return;
        }
        try {
            await addBook(title, author);
            sweetAlert.fire({
                title: 'สำเร็จ',
                text: 'เพิ่มหนังสือเรียบร้อยแล้ว',
                icon: 'success',
                confirmButtonText: 'ตกลง',
                onConfirm: () => navigation.goBack()
            });
        } catch (e) {
            sweetAlert.fire({
                title: 'ข้อผิดพลาด',
                text: 'ไม่สามารถเพิ่มหนังสือได้',
                icon: 'error',
                confirmButtonText: 'ตกลง'
            });
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50 p-6">
            <Text className="text-2xl font-bold text-gray-900 mb-6">เพิ่มหนังสือใหม่</Text>

            <View className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
                <View>
                    <Text className="text-gray-500 mb-2 ml-1">ชื่อหนังสือ</Text>
                    <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                        <BookOpen color="#6b7280" size={20} />
                        <TextInput
                            className="flex-1 ml-3 text-gray-900"
                            placeholder="กรอกชื่อหนังสือ"
                            value={title}
                            onChangeText={setTitle}
                        />
                    </View>
                </View>

                <View>
                    <Text className="text-gray-500 mb-2 ml-1">ชื่อผู้แต่ง</Text>
                    <View className="flex-row items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                        <User color="#6b7280" size={20} />
                        <TextInput
                            className="flex-1 ml-3 text-gray-900"
                            placeholder="กรอกชื่อผู้แต่ง"
                            value={author}
                            onChangeText={setAuthor}
                        />
                    </View>
                </View>

                <TouchableOpacity
                    onPress={handleAdd}
                    className="bg-indigo-600 rounded-xl py-4 flex-row justify-center items-center mt-4 shadow-lg shadow-indigo-200"
                >
                    <Save color="white" size={20} />
                    <Text className="text-white font-bold text-lg ml-2">บันทึกหนังสือ</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
