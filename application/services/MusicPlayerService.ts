import { AudioPlayer } from "expo-audio";
import { MusicTrack } from "../../domain/entities/MusicTrack";
import { MusicPlayer } from "../../infrastructure/music/MusicPlayer";
import { IMusicPlayerService } from "../interfaces/IMusicPlayerService";

export class MusicPlayerService implements IMusicPlayerService {
    async playTrack(track: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void> {
        await MusicPlayer.playTrack(track, setCurrentTrack, player);
    }

    async playNext(tracks: MusicTrack[], currentTrack: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void> {
        await MusicPlayer.playNext(tracks, currentTrack, setCurrentTrack, player);
    }

    async playPrevious(tracks: MusicTrack[], currentTrack: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void> {
        await MusicPlayer.playPrevious(tracks, currentTrack, setCurrentTrack, player);
    }

    async togglePlayPause(player: AudioPlayer): Promise<void> {
        await MusicPlayer.togglePlayPause(player);
    }

    async handleSeek(value: number, player: AudioPlayer): Promise<void> {
        await MusicPlayer.handleSeek(value, player);
    }
}