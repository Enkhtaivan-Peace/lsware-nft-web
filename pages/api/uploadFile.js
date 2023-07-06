// import axios from "axios";
import { NextApiHandler, NextApiRequest } from "next";
import formidable from "formidable";
import path from "path";
import fs from "fs/promises";

export const config = {
	api: {
		bodyParser: false
	}
};

const readFile = (req, saveLocally) => {
	const options = {};
	if (saveLocally) {
		options.uploadDir = path.join(process.env.UPLOAD_PATH);
		options.filename = (name, ext, path, form) => {
			return Date.now().toString() + "_" + path.originalFilename;
		};
	}
	options.maxFileSize = 7000 * 1024 * 1024;
	const form = formidable(options);
	return new Promise((resolve, reject) => {
		form.parse(req, (err, fields, files) => {
			if (err) reject(err);
			resolve({ fields, files });
		});
	});
};

const handler = async (req, res) => {
	let name = Date.now().toString() + "_" + path.originalFilename;
	try {
		await fs.readdir(path.join(process.env.UPLOAD_PATH));
	} catch (error) {
		fs.mkdir(process.env.UPLOAD_PATH, { recursive: true });
	}
	let data = await readFile(req, true);

	res.json({ done: "ok", path: data.files });
};

export default handler;
