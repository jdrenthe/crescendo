import { useState } from 'react';
import { useAudioPlayer } from 'expo-audio';
import { MusicTrack } from '../../domain/entities/MusicTrack';
import { MusicState } from '../../shared/MusicState';

// Create a singleton instance
let singletonState: MusicState | null = null;

const useMusicStateManager = (): MusicState => {
    // Always call useState hooks
    const [tracks, setTracks] = useState<MusicTrack[]>([]);
    const [currentTrack, setCurrentTrack] = useState<MusicTrack | null>(null);
    const [position, setPosition] = useState<number>(0);
    const [duration, setDuration] = useState<number>(0);

    // Initialize the audio player
    const player = useAudioPlayer();

    // Initialize the singleton state only once
    if (singletonState === null) {
        singletonState = {
            tracks: [tracks, (newTracks: MusicTrack[]) => {
                setTracks(newTracks); 
                singletonState!.tracks[0] = newTracks;
            }],
            currentTrack: [currentTrack, (track: MusicTrack | null) => {
                setCurrentTrack(track);
                singletonState!.currentTrack[0] = track; 
            }],
            position: [position, (pos: number) => {
                setPosition(pos);
                singletonState!.position[0] = pos; 
            }],
            duration: [duration, (dur: number) => {
                setDuration(dur); 
                singletonState!.duration[0] = dur;
            }],
            player,
        };
    }

    return singletonState;
};

export default useMusicStateManager;