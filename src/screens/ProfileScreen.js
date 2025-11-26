import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProfileScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Perfil do Habitante</Text>
            <Text style={styles.subtitle}>VAULT-111</Text>

            <View style={styles.infoCard}>
                <Text style={styles.cardTitle}>Informações Pessoais</Text>
                <Text style={styles.info}>Nome: Habitante Exemplo</Text>
                <Text style={styles.info}>Posto: Habitante Sênior</Text>
                <Text style={styles.info}>Nível: 15</Text>
                <Text style={styles.info}>Experiência: 2847 XP</Text>
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.cardTitle}>Conquistas</Text>
                <Text style={styles.info}>• 3 Programas Concluídos</Text>
                <Text style={styles.info}>• Sobrevivente do Wasteland</Text>
                <Text style={styles.info}>• Especialista em Tecnologia</Text>
            </View>

            <TouchableOpacity style={styles.editButton}>
                <Text style={styles.buttonText}>EDITAR PERFIL</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                style={styles.logoutButton}
                onPress={() => navigation.navigate('Login')}
            >
                <Text style={styles.buttonText}>SAIR DO VAULT</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFD700',
        textAlign: 'center',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 14,
        color: '#94A3B8',
        textAlign: 'center',
        marginBottom: 30,
    },
    infoCard: {
        backgroundColor: '#1E293B',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#374151',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 10,
    },
    info: {
        fontSize: 14,
        color: '#F1F5F9',
        marginBottom: 5,
    },
    editButton: {
        backgroundColor: '#1E3A8A',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    logoutButton: {
        backgroundColor: '#EF4444',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#F1F5F9',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
