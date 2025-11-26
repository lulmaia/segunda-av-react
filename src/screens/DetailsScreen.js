import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
    const { course } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.courseId}>PROGRAMA #{course.id.toString().padStart(3, '0')}</Text>
            <Text style={styles.title}>{course.name}</Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Descrição do Programa</Text>
                <Text style={styles.description}>{course.description}</Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Informações Técnicas</Text>
                
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Duração:</Text>
                    <Text style={styles.value}>4-6 semanas</Text>
                </View>
                
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Dificuldade:</Text>
                    <Text style={styles.value}>Intermediário</Text>
                </View>
                
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Instrutor:</Text>
                    <Text style={styles.value}>Supervisor Vault-Tec</Text>
                </View>
                
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Requisitos:</Text>
                    <Text style={styles.value}>Acesso nível 2</Text>
                </View>
            </View>

            <TouchableOpacity style={styles.enrollButton}>
                <Text style={styles.buttonText}>INSCREVER-SE</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.backButtonText}>VOLTAR</Text>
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
    courseId: {
        fontSize: 14,
        color: '#94A3B8',
        textAlign: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFD700',
        textAlign: 'center',
        marginBottom: 20,
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 10,
        padding: 15,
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
    description: {
        fontSize: 16,
        color: '#F1F5F9',
        lineHeight: 22,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#374151',
    },
    label: {
        fontSize: 14,
        color: '#94A3B8',
        fontWeight: 'bold',
    },
    value: {
        fontSize: 14,
        color: '#F1F5F9',
    },
    enrollButton: {
        backgroundColor: '#10B981',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    backButton: {
        backgroundColor: '#1E293B',
        borderWidth: 1,
        borderColor: '#374151',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#F1F5F9',
        fontSize: 16,
        fontWeight: 'bold',
    },
    backButtonText: {
        color: '#F1F5F9',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
