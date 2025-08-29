import fs from "fs";
import pdf from "pdf-parse-fork";

export async function readPDF(filePath) {
	try {
		if (!fs.existsSync(filePath)) {
			throw new Error(`File ${filePath} does not exist!`);
		}

		const dataBuffer = fs.readFileSync(filePath);
		const data = await pdf(dataBuffer);
		return data.text;
	} catch (error) {
		throw new Error(`Error reading PDF: ${error.message}`);
	}
}

export function isPDFFile(filePath) {
	return filePath.toLowerCase().endsWith(".pdf") && fs.existsSync(filePath);
}
