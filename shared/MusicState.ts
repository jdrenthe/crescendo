import { useAudioPlayer } from "expo-audio";
import { MusicTrack } from "../domain/entities/MusicTrack";

export interface MusicState {
    tracks: [MusicTrack[], (newTracks: MusicTrack[]) => void];
    currentTrack: [MusicTrack | null, (track: MusicTrack | null) => void];
    position: [number, (pos: number) => void];
    duration: [number, (dur: number) => void];
    player: ReturnType<typeof useAudioPlayer>;
}