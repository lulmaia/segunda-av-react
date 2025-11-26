import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen({ navigation }) {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (name.trim()) {
            navigation.navigate('Home', { user: name });
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>VAULT-TEC</Text>
            <Text style={styles.subtitle}>Sistema de Acesso</Text>

            <TextInput
                style={styles.input}
                placeholder="Nome do Habitante"
                placeholderTextColor="#94A3B8"
                value={name}
                onChangeText={setName}
            />
            
            <TextInput
                style={styles.input}
                placeholder="Código de Acesso"
                placeholderTextColor="#94A3B8"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                <Text style={styles.buttonText}>ACESSAR VAULT</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.altButton}>
                <Text style={styles.altButtonText}>Acesso RobCo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.altButton}>
                <Text style={styles.altButtonText}>Acesso Enclave</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFD700',
        textAlign: 'center',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#94A3B8',
        textAlign: 'center',
        marginBottom: 40,
    },
    input: {
        backgroundColor: '#1E293B',
        borderWidth: 1,
        borderColor: '#374151',
        borderRadius: 8,
        padding: 15,
        color: '#F1F5F9',
        fontSize: 16,
        marginBottom: 15,
    },
    loginButton: {
        backgroundColor: '#FFD700',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    buttonText: {
        color: '#0F172A',
        fontSize: 18,
        fontWeight: 'bold',
    },
    altButton: {
        backgroundColor: '#1E293B',
        borderWidth: 1,
        borderColor: '#374151',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10,
    },
    altButtonText: {
        color: '#F1F5F9',
        fontSize: 14,
    },
});
