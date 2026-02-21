import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, Linking, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockRoutes } from '../constants/mockData';

export default function CafeDetailScreen({ route, navigation }: any) {
    const { cafe, selectedRouteId } = route.params;
    const routesForCafe = mockRoutes[cafe.id as keyof typeof mockRoutes] || [];

    const defaultRoute = selectedRouteId
        ? routesForCafe.find((r) => r.id === selectedRouteId) || routesForCafe[0]
        : routesForCafe[0];

    const [selectedRoute, setSelectedRoute] = useState(defaultRoute);

    const openNavigationApp = () => {
        // In a real app, this would use deep linking to KakaoNavi or T-Map
        // passing the poly_coordinates as waypoints.
        // For MVP, if it's not implemented natively yet, we'll just show an alert or a mock URL.
        if (Platform.OS === 'web') {
            alert('네비게이션 연동은 모바일 앱 환경에서만 지원됩니다.');
        } else {
            const kakaoNaviUrl = `kakaonavi://navigate?name=${cafe.name}&y=${cafe.latitude}&x=${cafe.longitude}`;
            Linking.canOpenURL(kakaoNaviUrl).then(supported => {
                if (supported) {
                    Linking.openURL(kakaoNaviUrl);
                } else {
                    alert('카카오내비가 설치되어 있지 않습니다.');
                    // fallback to app store or play store
                }
            });
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>

            <ScrollView>
                <Image source={{ uri: cafe.image_url }} style={styles.image} />

                <View style={styles.content}>
                    <Text style={styles.title}>{cafe.name}</Text>
                    <Text style={styles.description}>{cafe.description}</Text>

                    <View style={styles.infoRow}>
                        <Ionicons name="bicycle" size={20} color="#FF6B6B" />
                        <Text style={styles.infoText}>{cafe.parking_info}</Text>
                    </View>

                    <Text style={styles.sectionTitle}>추천 라이딩 코스</Text>

                    {routesForCafe.length === 0 ? (
                        <Text style={styles.noRouteText}>등록된 코스가 없습니다.</Text>
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.routeContainer}>
                            {routesForCafe.map((r) => (
                                <TouchableOpacity
                                    key={r.id}
                                    style={[
                                        styles.routeCard,
                                        selectedRoute?.id === r.id && styles.routeCardSelected
                                    ]}
                                    onPress={() => setSelectedRoute(r)}
                                >
                                    <Text style={[
                                        styles.routeTheme,
                                        selectedRoute?.id === r.id && styles.routeTextSelected
                                    ]}>
                                        {r.theme}
                                    </Text>
                                    <Text style={[
                                        styles.routeDistance,
                                        selectedRoute?.id === r.id && styles.routeTextSelected
                                    ]}>
                                        {r.distance}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    )}

                    {selectedRoute && (
                        <View style={styles.startDriveContainer}>
                            <TouchableOpacity style={styles.startButton} onPress={openNavigationApp}>
                                <Text style={styles.startButtonText}>네비게이션 안내 시작 ({selectedRoute.theme})</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 8,
        borderRadius: 20,
    },
    image: {
        width: '100%',
        height: 250,
    },
    content: {
        padding: 20,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    description: {
        color: '#CCCCCC',
        fontSize: 16,
        marginBottom: 16,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        backgroundColor: '#333',
        padding: 12,
        borderRadius: 8,
    },
    infoText: {
        color: '#FFF',
        marginLeft: 8,
        fontSize: 14,
    },
    sectionTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    noRouteText: {
        color: '#999',
        fontStyle: 'italic',
    },
    routeContainer: {
        marginBottom: 20,
    },
    routeCard: {
        backgroundColor: '#2A2A2A',
        padding: 16,
        borderRadius: 12,
        marginRight: 12,
        borderWidth: 2,
        borderColor: 'transparent',
        minWidth: 140,
    },
    routeCardSelected: {
        borderColor: '#FF6B6B',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
    },
    routeTheme: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    routeDistance: {
        color: '#AAA',
        fontSize: 14,
    },
    routeTextSelected: {
        color: '#FF6B6B',
    },
    startDriveContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    startButton: {
        backgroundColor: '#FF6B6B',
        width: '100%',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    startButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
