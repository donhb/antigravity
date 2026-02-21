import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockReviews } from '../constants/mockData';

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={40} color="#1E1E1E" />
                </View>
                <Text style={styles.userName}>TestUser123</Text>
                <Text style={styles.userStats}>총 주행 거리: 1,250 km  |  획득 뱃지: 3개</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.sectionTitle}>내가 남긴 코스 리뷰</Text>
                <ScrollView>
                    {mockReviews.map(review => (
                        <View key={review.id} style={styles.reviewCard}>
                            <View style={styles.reviewHeader}>
                                <Text style={styles.routeName}>루트 ID: {review.routeId}</Text>
                                <View style={styles.ratingRow}>
                                    <Ionicons name="star" size={16} color="#FFD700" />
                                    <Text style={styles.ratingText}>{review.rating.toFixed(1)}</Text>
                                </View>
                            </View>

                            <View style={styles.tagsContainer}>
                                {review.tags.map(tag => (
                                    <View key={tag} style={styles.tagBadge}>
                                        <Text style={styles.tagText}>{tag}</Text>
                                    </View>
                                ))}
                            </View>

                            <Text style={styles.reviewContent}>{review.content}</Text>
                            <Text style={styles.reviewDate}>{review.date}</Text>
                        </View>
                    ))}
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
    },
    header: {
        paddingTop: 80,
        paddingBottom: 30,
        backgroundColor: '#2A2A2A',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#CCC',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 8,
    },
    userStats: {
        fontSize: 14,
        color: '#AAA',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 16,
    },
    reviewCard: {
        backgroundColor: '#2A2A2A',
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    routeName: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        color: '#FFD700',
        marginLeft: 4,
        fontWeight: 'bold',
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 12,
    },
    tagBadge: {
        backgroundColor: '#333',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 16,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#555',
    },
    tagText: {
        color: '#CCC',
        fontSize: 12,
    },
    reviewContent: {
        color: '#EEE',
        lineHeight: 20,
        marginBottom: 12,
    },
    reviewDate: {
        color: '#888',
        fontSize: 12,
        textAlign: 'right',
    }
});
