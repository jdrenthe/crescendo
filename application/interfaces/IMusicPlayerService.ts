import { AudioPlayer } from "expo-audio";
import { MusicTrack } from "../../domain/entities/MusicTrack";

export interface IMusicPlayerService {
    /**
     * Plays a specified track and updates the current track state.
     * @param track - The MusicTrack object to play.
     * @param setCurrentTrack - A state setter function to update the current track.
     * @param player - The AudioPlayer instance to control playback.
     */
    playTrack(track: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void>;

     /**
     * Plays the next track in the playlist.
     * If there is no current track or if the current track is the last one, it does nothing.
     * @param tracks - An array of MusicTrack objects representing the playlist.
     * @param currentTrack - The currently playing MusicTrack.
     * @param setCurrentTrack - A state setter function to update the current track.
     * @param player - The AudioPlayer instance to control playback.
     */
    playNext(tracks: MusicTrack[], currentTrack: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void>;

    /**
     * Plays the previous track in the playlist.
     * If there is no current track or if the current track is the first one, it does nothing.
     * @param tracks - An array of MusicTrack objects representing the playlist.
     * @param currentTrack - The currently playing MusicTrack.
     * @param setCurrentTrack - A state setter function to update the current track.
     * @param player - The AudioPlayer instance to control playback.
     */
    playPrevious(tracks: MusicTrack[], currentTrack: MusicTrack, setCurrentTrack: (track: MusicTrack | null) => void, player: AudioPlayer): Promise<void>;

    /**
     * Toggles play/pause state of the audio player.
     * @param player - The AudioPlayer instance to control.
     */
    togglePlayPause(player: AudioPlayer): Promise<void>;

    /**
     * Seeks to a specific position in the currently playing track.
     * @param value - The position in seconds to seek to.
     * @param player - The AudioPlayer instance to control.
     */
    handleSeek(value: number, player: AudioPlayer): Promise<void>;
}