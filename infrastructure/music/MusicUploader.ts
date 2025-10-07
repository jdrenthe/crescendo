import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import uuid from 'react-native-uuid';
import { MusicTrack } from '../../domain/entities/MusicTrack';

let memoryTrackList: MusicTrack[] = [];

const STORAGE_KEY = 'music_tracks';

export const MusicUploader = {
    async pickAndSave(): Promise<boolean> {
        // Clear the in-memory track list
        const result = await DocumentPicker.getDocumentAsync({
            type: 'audio/*',
            multiple: true,
            copyToCacheDirectory: true,
        });

        // Check if the user canceled the picker or no assets were selected
        if (!result.canceled && result.assets?.length > 0) {
            for (const asset of result.assets) {
                const filename = `${uuid.v4()}.mp3`;
                const destPath = FileSystem.documentDirectory + filename;

                // Ensure the destination directory exists
                await FileSystem.copyAsync({ from: asset.uri, to: destPath });

                // Create a full URI for the track
                const fullUri = destPath.startsWith('file://') ? destPath : `file://${destPath}`;
                const track: MusicTrack = {
                    id: filename,
                    title: asset.name ?? filename,
                    filePath: fullUri,
                    duration: 0,
                };

                // Add the track to the in-memory list
                memoryTrackList.push(track);
            }

            // Save the updated track list to AsyncStorage
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(memoryTrackList));
            return true;
        }

        return false;
    },

    async deleteTrack(trackId: string): Promise<void> {
        // Filter out the track to be deleted from the in-memory list
        memoryTrackList = memoryTrackList.filter(track => track.id !== trackId);

        // Remove the track from AsyncStorage
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(memoryTrackList));
    },

    async getTracks(): Promise<MusicTrack[]> {
        // If the in-memory list is not empty, return it
        if (memoryTrackList.length > 0) return memoryTrackList;

        // If the in-memory list is empty, load from AsyncStorage
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
            memoryTrackList = JSON.parse(stored);
        }

        // Log the titles of the loaded tracks
        memoryTrackList.forEach((track) => { console.log('title:', track.title); });
        return memoryTrackList;
    },

    async refreshTracks(setTracks: (newTracks: MusicTrack[]) => void): Promise<void> {
        const list = await this.getTracks();
        console.log('Refreshing tracks:', list);
        setTracks(list);
    }
};
