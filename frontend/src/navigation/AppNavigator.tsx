import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { ActivityIndicator, View } from 'react-native';

// Screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import UserHomeScreen from '../screens/UserHomeScreen';
import BookListScreen from '../screens/BookListScreen';
import BorrowScreen from '../screens/BorrowScreen';
import ReturnScreen from '../screens/ReturnScreen';
import HistoryScreen from '../screens/HistoryScreen';

import AdminHomeScreen from '../screens/AdminHomeScreen';
import AdminMemberListScreen from '../screens/AdminMemberListScreen';
import AdminAddBookScreen from '../screens/AdminAddBookScreen';
import AdminBorrowedListScreen from '../screens/AdminBorrowedListScreen';
import AdminBookListScreen from '../screens/AdminBookListScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#4f46e5" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {user ? (
                    user.role === 'admin' ? (
                        // Admin Stack
                        <>
                            <Stack.Screen name="AdminHome" component={AdminHomeScreen} />
                            <Stack.Screen name="AdminMemberList" component={AdminMemberListScreen} options={{ headerShown: true, title: 'สมาชิก', headerBackTitleVisible: false }} />
                            <Stack.Screen name="AdminAddBook" component={AdminAddBookScreen} options={{ headerShown: true, title: 'เพิ่มหนังสือ', headerBackTitleVisible: false }} />
                            <Stack.Screen name="AdminBorrowedList" component={AdminBorrowedListScreen} options={{ headerShown: true, title: 'รายการยืมที่ยังไม่คืน', headerBackTitleVisible: false }} />
                            <Stack.Screen name="AdminBookList" component={AdminBookListScreen} options={{ headerShown: true, title: 'หนังสือทั้งหมด', headerBackTitleVisible: false }} />
                        </>
                    ) : (
                        // User Stack
                        <>
                            <Stack.Screen name="UserHome" component={UserHomeScreen} />
                            <Stack.Screen name="BookList" component={BookListScreen} options={{ headerShown: true, title: 'ห้องสมุด', headerBackTitleVisible: false }} />
                            <Stack.Screen name="Borrow" component={BorrowScreen} options={{ headerShown: true, title: 'ยืมหนังสือ', headerBackTitleVisible: false }} />
                            <Stack.Screen name="Return" component={ReturnScreen} options={{ headerShown: true, title: 'คืนหนังสือ', headerBackTitleVisible: false }} />
                            <Stack.Screen name="History" component={HistoryScreen} options={{ headerShown: true, title: 'ประวัติการยืม', headerBackTitleVisible: false }} />
                        </>
                    )
                ) : (
                    // Auth Stack
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
