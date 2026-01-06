import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import globalStyle from '../../global_style';
import ActionButton from '../components/ActionButton';

const PROFILEDATA = {
    imageUri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80', 
    name: 'Mathee', 
    bio: "Computer Science Student @KU KPS\nFullstack Developer"
}

export default function ProfileScreen() {
    return (
        <View style={[globalStyle.container, styles.container]}>
            <View style={styles.profileHeader}>
                <View style={styles.avatarContainer}>
                    <Image 
                        source={{ uri: PROFILEDATA.imageUri }} 
                        style={styles.avatar} 
                    />
                </View>
                <Text style={styles.name}>{PROFILEDATA.name}</Text>
                <Text style={styles.bio}>{PROFILEDATA.bio}</Text>
            </View>

            <View style={styles.actionSection}>
                <ActionButton 
                    title="Edit Profile" 
                    onPress={() => alert('Edit Profile clicked')} 
                />
                <View style={{ height: 16 }} />
                <ActionButton 
                    title="Sign Out" 
                    onPress={() => alert('Sign Out clicked')} 
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 60,
        backgroundColor: '#f9f9f9',
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 40,
    },
    avatarContainer: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 8,
        marginBottom: 20,
    },
    avatar: {
        width: 130,
        height: 130,
        borderRadius: 65,
        borderWidth: 4,
        borderColor: '#fff',
    },
    name: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    bio: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 30,
    },
    actionSection: {
        width: '80%',
    }
});