import { MusicTrack } from "../../domain/entities/MusicTrack";

export interface IMusicUploaderService {
    /**
    * Picks audio files and saves them to the local storage.
    */
    pickAndSave(): Promise<boolean>;

    /**
     * Deletes a track from memory and AsyncStorage.
     * @param trackId
     */
    deleteTrack(trackId: string): Promise<void>;

    /**
    * Retrieves the list of tracks from memory or AsyncStorage.
    * @returns An array of MusicTrack objects.
    */
    getTracks(): Promise<MusicTrack[]>;

    /**
    * Refreshes the list of tracks by fetching them from the MusicUploader.
    * @param params - The current state of the music player.
    */
    refreshTracks(setTracks: (newTracks: MusicTrack[]) => void): Promise<void>;
}