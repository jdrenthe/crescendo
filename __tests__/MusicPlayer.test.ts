import { AudioPlayer,  } from "expo-audio";
import { IMusicPlayerService } from "../application/interfaces/IMusicPlayerService";
import { MusicPlayerService } from "../application/services/MusicPlayerService";
import { MusicTrack } from "../domain/entities/MusicTrack";

const musicPlayerService: IMusicPlayerService = new MusicPlayerService();

const mockTrack: MusicTrack = {
    id: '1',
    title: 'Track One',
    filePath: 'file://track1.mp3',
    duration: 0,
};

const mock: Partial<AudioPlayer> = {
    replace: jest.fn(),
    play: jest.fn(),
    pause: jest.fn(),
    seekTo: jest.fn(),
    playing: false,
};

const mockPlayer: AudioPlayer = mock as AudioPlayer;

describe('MusicPlayer', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should play a track', async () => {
        const setTrack = jest.fn();
        await musicPlayerService.playTrack(mockTrack, setTrack, mockPlayer);
        expect(mockPlayer.replace).toHaveBeenCalledWith({ uri: mockTrack.filePath });
        expect(mockPlayer.play).toHaveBeenCalled();
        expect(setTrack).toHaveBeenCalledWith(mockTrack);
    });

    it('should toggle play/pause', async () => {
        mockPlayer.playing = true;
        await musicPlayerService.togglePlayPause(mockPlayer);
        expect(mockPlayer.pause).toHaveBeenCalled();

        mockPlayer.playing = false;
        await musicPlayerService.togglePlayPause(mockPlayer);
        expect(mockPlayer.play).toHaveBeenCalled();
    });

    it('should seek to a position', async () => {
        await musicPlayerService.handleSeek(42, mockPlayer);
        expect(mockPlayer.seekTo).toHaveBeenCalledWith(42);
    });
});