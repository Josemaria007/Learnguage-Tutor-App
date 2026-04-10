// let ffmpegInstance: any = null;
//
// export async function compressVideo(file: File): Promise<Blob> {
//     if (typeof window === 'undefined') {
//         throw new Error('compressVideo must be called on the client side');
//     }
//
//     if (!ffmpegInstance) {
//         const { FFmpeg } = await import('@ffmpeg/ffmpeg');
//         const { fetchFile } = await import('@ffmpeg/util');
//
//         ffmpegInstance = new FFmpeg();
//         ffmpegInstance.fetchFile = fetchFile;
//     }
//
//     if (!ffmpegInstance.loaded) {
//         await ffmpegInstance.load();
//     }
//
//     await ffmpegInstance.writeFile('input.mp4', await ffmpegInstance.fetchFile(file));
//     await ffmpegInstance.exec(['-i', 'input.mp4', '-vcodec', 'libx264', '-crf', '28', 'output.mp4']);
//     const data = await ffmpegInstance.readFile('output.mp4');
//
//     return new Blob([data], { type: 'video/mp4' });
// }
