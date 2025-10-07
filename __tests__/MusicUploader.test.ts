import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import { MusicTrack } from '../domain/entities/MusicTrack';
import { IMusicUploaderService } from '../application/interfaces/IMusicUploaderService';
import { MusicUploaderService } from '../application/services/MusicUploaderService';

const musicUploaderService: IMusicUploaderService = new MusicUploaderService();

jest.mock('@react-native-async-storage/async-storage');
jest.mock('expo-document-picker');
jest.mock('expo-file-system');
jest.mock('react-native-uuid', () => ({
    v4: () => 'mock-id',
}));

const mockTrack: MusicTrack = {
    id: 'mock-id.mp3',
    title: 'Mock Track',
    filePath: 'file://mock-dir/mock-id.mp3',
    duration: 0,
};

describe('MusicUploader', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        Object.defineProperty(FileSystem, 'documentDirectory', {
            value: 'file://mock-dir/',
            configurable: true,
        });
        (AsyncStorage.setItem as jest.Mock).mockResolvedValue(undefined);
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
    });

    //TODO: Add tests for pickAndSave method

    it('should load tracks from AsyncStorage', async () => {
        const stored = JSON.stringify([mockTrack]);
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(stored);

        const result = await musicUploaderService.getTracks();
        expect(result.length).toBe(1);
        expect(result[0].title).toBe('Mock Track');
    });

    it('should delete a track', async () => {
        const stored = JSON.stringify([mockTrack]);
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(stored);
        await musicUploaderService.getTracks();
        await musicUploaderService.deleteTrack('mock-id.mp3');
        expect(AsyncStorage.setItem).toHaveBeenCalledWith(
            expect.any(String),
            JSON.stringify([])
        );
    });
});
