

import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserData } from '../srore/slice/userSlice';

export default function DashboardScreen() {
    const dispatch = useDispatch();
    const { data, status, error } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(fetchUserData());
    }, [dispatch]);

    if (status === 'loading') {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (status === 'failed') {
        return (
            <View style={styles.center}>
                <Text>Error: {error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.center}>
            <Text style={styles.title}>Dashboard</Text>
            {data && (
                <>
                    <Text>Name: {data.name}</Text>
                    <Text>Email: {data.email}</Text>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});
