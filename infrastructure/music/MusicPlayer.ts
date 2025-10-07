import { AudioPlayer } from "expo-audio";
import { MusicTrack } from "../../domain/entities/MusicTrack";

export const MusicPlayer = {
    async playTrack(track: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void> {
        if (!track || !track.filePath) {
            console.warn('Invalid track or file path:', track);
            return;
        }

        if (!setCurrentTrack) {
            console.warn('setCurrentTrack function is not provided.');
            return;
        }

        if (!player || !player.replace || !player.play) {
            console.warn('Audio player not initialized or missing methods.');
            return;
        }

        try {
            // Replace the current track in the player and start playback
            await player.replace({ uri: track.filePath });
            await player.play();

            // Set the current track after successfully starting playback
            setCurrentTrack(track);
        } catch (err) {
            console.error('Error playing track:', err);
        }
    },

    async playNext(tracks: MusicTrack[], currentTrack: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void> {
        if (!tracks || tracks.length === 0) {
            console.warn('No tracks available to play next.');
            return;
        }

        if (!currentTrack) {
            console.warn('No current track to play next from.');
            return;
        }

        const index = tracks.findIndex(t => t.id === currentTrack.id);
        if (index < tracks.length - 1) {
            // If it's not the last track, play the next track
            await this.playTrack(tracks[index + 1], setCurrentTrack, player);
        } if (index === tracks.length - 1) {
            // If it's the last track, loop back to the first track
            await this.playTrack(tracks[0], setCurrentTrack, player)
        }
    },

    async playPrevious(tracks: MusicTrack[], currentTrack: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void> {
        if (!tracks || tracks.length === 0) {
            console.warn('No tracks available to play next.');
            return;
        }

        if (!currentTrack) {
            console.warn('No current track to play next from.');
            return;
        }

        const index = tracks.findIndex(t => t.id === currentTrack.id);
        if (index > 0) {
            // If it's not the first track, play the previous track
            await this.playTrack(tracks[index - 1], setCurrentTrack, player);
        } if (index === 0) {
            // If it's the first track, loop back to the last track
            await this.playTrack(tracks[tracks.length - 1], setCurrentTrack, player);
        }
    },

    async togglePlayPause(player: AudioPlayer): Promise<void> {
        // Check if the player is initialized and has the necessary methods
        if (player.playing) {
            await player.pause();
        } else {
            await player.play();
        }
    },

    async handleSeek(value: number, player: AudioPlayer): Promise<void> {
        await player.seekTo(value);
    },
}