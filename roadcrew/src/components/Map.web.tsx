import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Web mockup for react-native-maps to avoid build errors.
// In a real production web app, we'd use react-google-maps or similar.

export const Marker = ({ title }: any) => {
    return null;
};

export const Polyline = () => {
    return null;
};

export const PROVIDER_DEFAULT = null;

export default function MapView(props: any) {
    return (
        <View style={[styles.container, props.style]}>
            <Text style={styles.text}>Map View is only supported on Native (iOS/Android) in this MVP.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#333',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#FFF',
        textAlign: 'center',
        padding: 20,
    }
});
