import { MusicTrack } from '../../domain/entities/MusicTrack';
import { MusicUploader } from '../../infrastructure/music/MusicUploader';
import { IMusicUploaderService } from '../interfaces/IMusicUploaderService';

export class MusicUploaderService implements IMusicUploaderService {
    async pickAndSave(): Promise<boolean> {
        return MusicUploader.pickAndSave();
    }

    async deleteTrack(trackId: string): Promise<void> {
        MusicUploader.deleteTrack(trackId);
    }

    async getTracks(): Promise<MusicTrack[]> {
        return MusicUploader.getTracks();
    }

    async refreshTracks(setTracks: (newTracks: MusicTrack[]) => void): Promise<void> {
        MusicUploader.refreshTracks(setTracks);
    }
}