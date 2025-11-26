import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { coursesService } from '../data/coursesService';

export default function HomeScreen({ navigation, route }) {
    const { user } = route.params || {};
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        initializeAndLoadCourses();
    }, []);

    const initializeAndLoadCourses = async () => {
        try {
            setError(null);
            await coursesService.initializeFirebaseData();
            await loadCourses();
        } catch (error) {
            setError('Falha na conexão com o servidor. Verifique sua internet.');
            setLoading(false);
        }
    };

    const loadCourses = async () => {
        try {
            const coursesData = await coursesService.getCourses();
            setCourses(coursesData);
            setError(null);
        } catch (error) {
            setError('Não foi possível carregar os programas de treinamento.');
            setCourses([]);
        } finally {
            setLoading(false);
        }
    };

    const renderCourse = ({ item }) => (
        <TouchableOpacity
            style={styles.courseCard}
            onPress={() => navigation.navigate('Details', { course: item })}
        >
            <Text style={styles.courseName}>{item.name}</Text>
            <Text style={styles.courseDescription}>{item.description}</Text>
            <View style={styles.courseFooter}>
                <Text style={styles.courseId}>ID: {item.id}</Text>
                <Text style={styles.accessText}>ACESSAR →</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo ao Vault</Text>
            <Text style={styles.userName}>{user || 'Habitante'}</Text>

            <Text style={styles.sectionTitle}>Programas de Treinamento</Text>
            {loading ? (
                <ActivityIndicator size="large" color="#FFD700" style={{ marginTop: 50 }} />
            ) : error ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorTitle}>Erro de Conexão</Text>
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity 
                        style={styles.retryButton}
                        onPress={() => {
                            setLoading(true);
                            initializeAndLoadCourses();
                        }}
                    >
                        <Text style={styles.retryButtonText}>TENTAR NOVAMENTE</Text>
                    </TouchableOpacity>
                </View>
            ) : courses.length > 0 ? (
                <FlatList
                    data={courses}
                    keyExtractor={(item) => item.id}
                    renderItem={renderCourse}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>Nenhum programa de treinamento cadastrado</Text>
                    <TouchableOpacity 
                        style={styles.retryButton}
                        onPress={() => {
                            setLoading(true);
                            initializeAndLoadCourses();
                        }}
                    >
                        <Text style={styles.retryButtonText}>RECARREGAR</Text>
                    </TouchableOpacity>
                </View>
            )}

            <TouchableOpacity
                style={styles.profileButton}
                onPress={() => navigation.navigate('Profile')}
            >
                <Text style={styles.buttonText}>PERFIL DO HABITANTE</Text>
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
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFD700',
        textAlign: 'center',
    },
    userName: {
        fontSize: 18,
        color: '#F1F5F9',
        textAlign: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#F1F5F9',
        marginBottom: 15,
    },
    courseCard: {
        backgroundColor: '#1E293B',
        borderRadius: 10,
        padding: 15,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#374151',
    },
    courseName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 5,
    },
    courseDescription: {
        fontSize: 14,
        color: '#94A3B8',
        marginBottom: 10,
    },
    courseFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    courseId: {
        fontSize: 12,
        color: '#94A3B8',
    },
    accessText: {
        fontSize: 14,
        color: '#FFD700',
        fontWeight: 'bold',
    },
    profileButton: {
        backgroundColor: '#1E3A8A',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 15,
    },
    buttonText: {
        color: '#F1F5F9',
        fontSize: 16,
        fontWeight: 'bold',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
    },
    emptyText: {
        color: '#94A3B8',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
    },
    errorTitle: {
        color: '#EF4444',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    errorText: {
        color: '#94A3B8',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 20,
    },
    retryButton: {
        backgroundColor: '#FFD700',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    retryButtonText: {
        color: '#0F172A',
        fontSize: 14,
        fontWeight: 'bold',
    },
});
