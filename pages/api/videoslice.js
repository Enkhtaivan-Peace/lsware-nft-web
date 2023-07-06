const ffmpeg = require("fluent-ffmpeg");
const ffmpegPath = require("@ffmpeg-installer/ffmpeg").path;
const ffprobePath = require("@ffprobe-installer/ffprobe").path;
const fs = require("fs");

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath);

export default async function handler(req, res) {
	let name = Date.now();
	const outputFile = process.env.UPLOAD_PATH + "/" + name + "_newFile.mp4";
	const filePath = process.env.UPLOAD_PATH + "/" + req.body.newPath;

	ffmpeg.ffprobe(filePath, function (err, metadata) {
		if (err) return;
		const stream = metadata.streams[0];
		const width = stream.width;
		const height = stream.height;
		const duration = stream.duration;

		ffmpeg(filePath)
			.setStartTime("00:00:00")
			.setDuration(duration < 10 ? duration : 10)
			.size(width > height ? "500x?" : "?x500")
			.fps(30)
			.output(outputFile)
			.on("end", async function (err) {
				if (!err) {
					const gifData = await fs.readFileSync(outputFile);
					res.setHeader("Content-Type", "video/mp4");
					res.send(
						"data:video/mp4;base64," + Buffer.from(gifData).toString("base64")
					);
				}
			})
			.on("error", function (err) {
				res.status(500).send("Internal Server Error");
			})
			.run();
	});
}
