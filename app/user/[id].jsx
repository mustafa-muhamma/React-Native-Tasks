import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function UserDetails() {
    const { user } = useLocalSearchParams();
    const userData = JSON.parse(user);
    const navigation = useNavigation();

    useLayoutEffect(() => {
        navigation.setOptions({ title: userData.name });
    }, [navigation, userData.name]);

    return (
        <ThemedView style={styles.container}>
            <View style={styles.header}>
                <Icon name="person" size={80} color="#007AFF" />
                <ThemedText type="title" style={styles.name}>{userData.name}</ThemedText>
            </View>

            <View style={styles.infoBox}>
                <ThemedText>Email: {userData.email}</ThemedText>
                <ThemedText>Phone: {userData.phone}</ThemedText>
                <ThemedText>Username: {userData.username}</ThemedText>
                <ThemedText>Website: {userData.website}</ThemedText>
                <ThemedText>Company: {userData.company?.name}</ThemedText>
                <ThemedText>City: {userData.address?.city}</ThemedText>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginTop: 60,
        marginBottom: 20,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 10,
    },
    infoBox: {
        gap: 10,
        marginTop: 20,
    },
});
