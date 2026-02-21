import React, { useMemo } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockCafes, mockRoutes, mockReviews } from '../constants/mockData';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen({ navigation }: any) {
    // Flatten all routes and attach their cafe data
    const allRoutes = useMemo(() => {
        return Object.entries(mockRoutes).flatMap(([cafeId, routes]) => {
            const cafe = mockCafes.find(c => c.id === cafeId);
            return routes.map(route => {
                // Calculate average rating for the route
                const routeReviews = mockReviews.filter(r => r.routeId === route.id);
                const avgRating = routeReviews.length > 0
                    ? (routeReviews.reduce((sum, r) => sum + r.rating, 0) / routeReviews.length).toFixed(1)
                    : 'N/A';

                return {
                    ...route,
                    cafe,
                    avgRating,
                    reviewsCount: routeReviews.length
                };
            });
        });
    }, []);

    const renderRouteCard = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => {
                if (item.cafe) {
                    navigation.navigate('CafeDetail', { cafe: item.cafe, selectedRouteId: item.id });
                }
            }}
        >
            <ImageBackground
                source={{ uri: item.cafe?.image_url }}
                style={styles.cardImageBg}
                imageStyle={styles.cardImage}
            >
                <View style={styles.cardOverlay}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.theme}</Text>
                    </View>
                </View>
            </ImageBackground>

            <View style={styles.cardContent}>
                <Text style={styles.cafeName}>{item.cafe?.name}</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Ionicons name="location" size={14} color="#AAA" />
                        <Text style={styles.statText}>{item.distance}</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Ionicons name="star" size={14} color="#FFD700" />
                        <Text style={styles.statText}>{item.avgRating} ({item.reviewsCount} 리뷰)</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>🔥 인기 라이딩 코스</Text>
                <Text style={styles.subtitle}>라이더들이 인정한 최고의 테마 코스들</Text>
            </View>

            <FlatList
                data={allRoutes}
                keyExtractor={(item) => item.id}
                renderItem={renderRouteCard}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
    },
    header: {
        padding: 20,
        backgroundColor: '#1E1E1E',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#AAA',
    },
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#2A2A2A',
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    cardImageBg: {
        width: '100%',
        height: 180,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    cardImage: {
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    cardOverlay: {
        padding: 12,
    },
    badge: {
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    cardContent: {
        padding: 16,
    },
    cafeName: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 16,
    },
    statText: {
        color: '#AAA',
        fontSize: 14,
        marginLeft: 4,
    }
});
