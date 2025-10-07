import React, { useState, useEffect } from 'react';

import { ActivityIndicator, Button, FlatList, Text, TouchableOpacity, View } from 'react-native';

import { setAudioModeAsync, InterruptionModeAndroid } from 'expo-audio';

import useMusicStateManager from '../../application/managers/MusicStateManager';

import { IMusicPlayerService } from '../../application/interfaces/IMusicPlayerService';
import { MusicPlayerService } from '../../application/services/MusicPlayerService';

import { IMusicUploaderService } from '../../application/interfaces/IMusicUploaderService';
import { MusicUploaderService } from '../../application/services/MusicUploaderService';
import MusicControls from '../../components/MusicControls';

import Ionicons from '@expo/vector-icons/Ionicons';

const musicPlayerService: IMusicPlayerService = new MusicPlayerService();
const musicUploaderService: IMusicUploaderService = new MusicUploaderService();

export default function HomeScreen() {
    const [loading, setLoading] = useState(false);
    const { tracks, currentTrack, position, duration, player } = useMusicStateManager();
    const [, setTracks] = tracks;
    const [current, setCurrentTrack] = currentTrack;
    const [, setPosition] = position;
    const [, setDuration] = duration;

    const handleUpload = async () => {
        setLoading(true);
        const result = await musicUploaderService.pickAndSave();

        // Check if the user canceled the picker or no assets were selected
        if (!result) {
            setLoading(false);
            return;
        }

        await musicUploaderService.refreshTracks(setTracks);
        setLoading(false);
    };

    const handleDelete = async (currentId: string) => {
        setLoading(true);
        player.pause(); // Pause playback before deleting

        await musicUploaderService.deleteTrack(currentId);
        await musicUploaderService.refreshTracks(setTracks);

        setCurrentTrack(null); // Reset current
        setPosition(0); // Reset position
        setDuration(0); // Reset duration
        setLoading(false);
    }

    // Refresh tracks when the component mounts
    useEffect(() => {
         musicUploaderService.refreshTracks(setTracks);
        //return () => {
        //    player.pause();
        //};
    }, [setTracks]);

    // Set audio mode for playback
    useEffect(() => {
        const mode: InterruptionModeAndroid = 'doNotMix'
        setAudioModeAsync({
            interruptionModeAndroid: mode,
            shouldPlayInBackground: true,
            shouldRouteThroughEarpiece: false,
        }).catch(console.error);
    }, []);

    return (
        <View className="bg-white">
            {tracks[0] === null || tracks[0].length === 0 ? (
                <View>
                    <View className="h-4/5">
                        <Text className="text-2xl font-bold text-center">Crescendo</Text>
                    </View>
                    <TouchableOpacity className="m-14 border-current border-2 p-4 rounded-full" onPress={handleUpload} disabled={loading}>
                        <Text className="text-2Sxl font-bold text-center">Add Music</Text>
                    </TouchableOpacity>
                    {loading && (
                        <View className="my-4 items-center">
                            <ActivityIndicator size="small" color="#888" />
                            <Text>Uploading...</Text>
                        </View>
                    )}
                </View>
            ) : (
                <View className="h-dvh">
                    <View className="flex-row justify-around">
                        <TouchableOpacity onPress={() => {
                            if (current) {
                                handleDelete(current.id)
                            }
                        }} disabled={loading}>
                                <Ionicons name="trash-outline" size={24} color="black" style={{ opacity: current ? 1 : 0.5 }} />
                        </TouchableOpacity>
                        <View>
                            <Text className="text-2xl font-bold">Crescendo</Text>
                        </View>
                        <TouchableOpacity onPress={handleUpload} disabled={loading}>
                            <Ionicons name="add-circle-outline" size={24} color="black" />
                        </TouchableOpacity>
                    </View>
                    <View className="flex flex-col">
                        <View className="flex-1 h-3/4 px-4">
                            <FlatList
                                data={tracks[0]}
                                pagingEnabled={false}
                                showsHorizontalScrollIndicator={true}
                                keyExtractor={(item) => item.id}
                                className="my-4"
                                renderItem={({ item }) => (
                                    <View className="w-[${Dimensions.get('window').width - 32}px]">
                                        <TouchableOpacity onPress={() => musicPlayerService.playTrack(item, setCurrentTrack, player)}>
                                            <Text className={`text-lg ${item.id === current?.id ? 'font-bold text-blue-600' : ''}`}>
                                                {item.title}
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                )} />
                        </View>
                        <View className="flex bg-white px-4 py-6">
                            <MusicControls
                                tracks={tracks}
                                currentTrack={currentTrack}
                                position={position}
                                duration={duration}
                                player={player} />
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
}
