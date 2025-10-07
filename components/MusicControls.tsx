import Slider from '@react-native-community/slider';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { useAudioPlayer } from 'expo-audio';
import { IMusicPlayerService } from '../application/interfaces/IMusicPlayerService';
import { MusicPlayerService } from '../application/services/MusicPlayerService';
import { MusicTrack } from '../domain/entities/MusicTrack';

import Ionicons from '@expo/vector-icons/Ionicons';

const musicPlayerService: IMusicPlayerService = new MusicPlayerService();

function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

type Props = {
    tracks: [MusicTrack[], (newTracks: MusicTrack[]) => void];
    currentTrack: [MusicTrack | null, (track: MusicTrack | null) => void];
    position: [number, (pos: number) => void];
    duration: [number, (dur: number) => void];
    player: ReturnType<typeof useAudioPlayer>;
};

const MusicControls: React.FC<Props> = ({
    tracks,
    currentTrack,
    position,
    duration,
    player, }) => {
    const [trackList] = tracks;
    const [current, setCurrentTrack] = currentTrack;
    const [currentPosition, setPosition] = position;
    const [currentDuration, setDuration] = duration;

    // Update position and duration every 500ms
    useEffect(() => {
        const interval = setInterval(() => {
            setPosition(player.currentTime ?? 0);
            setDuration(player.duration ?? 0);
        }, 500);
        return () => clearInterval(interval);
    }, [player, setDuration, setPosition]);

    return (
        <View>
            <View className="h-8 whitespace-nowrap">
                {current && (
                    <Text className="text-center text-lg font-bold whitespace-nowrap">{current.title}</Text>
                )}
            </View>

            <Slider
                minimumValue={0}
                maximumValue={currentDuration}
                value={currentPosition}
                onValueChange={(value) => {
                    if (currentPosition !== value) setPosition(value);
                }}
                onSlidingComplete={() => musicPlayerService.handleSeek(currentPosition, player)}
                minimumTrackTintColor="#60a5fa" // left side color
                thumbTintColor="#2563eb"
            />

            <Text className="text-center mt-2">
                {formatTime(currentPosition)} / {formatTime(currentDuration)}
            </Text>

            <View className="flex-row justify-around mt-4">
                <TouchableOpacity
                    disabled={!current}
                    onPress={() => {
                        if (current) {
                            musicPlayerService.playPrevious(trackList, current, setCurrentTrack, player);
                        }
                    }}
                    style={{ opacity: current ? 1 : 0.5 }} >
                    <Ionicons name="play-back" size={24} color="black" />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        if (current) {
                            musicPlayerService.togglePlayPause(player);
                        }
                    }}
                    style={{ opacity: current ? 1 : 0.5 }}>
                    {player.playing ?
                        (<Ionicons name="pause" size={28} color="black" />)
                        : (<Ionicons name="play" size={28} color="black" />)}
                </TouchableOpacity>
                <TouchableOpacity
                    disabled={!current}
                    onPress={() => {
                        if (current) {
                            musicPlayerService.playNext(trackList, current, setCurrentTrack, player);
                        }
                    }}
                    style={{ opacity: current ? 1 : 0.5 }}>
                    <Ionicons name="play-forward" size={24} color="black" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default MusicControls;