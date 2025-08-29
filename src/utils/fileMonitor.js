import fs from "fs";
import path from "path";

export function scanForPDFFiles(folderPath = "./") {
	try {
		const files = fs.readdirSync(folderPath);
		const pdfFiles = files.filter(
			(file) => path.extname(file).toLowerCase() === ".pdf"
		);

		return pdfFiles.map((file) => path.join(folderPath, file));
	} catch (error) {
		console.error("❌ Error scanning folder:", error.message);
		return [];
	}
}

export function checkForNewPDFFiles(folderPath = "./", processedFiles = []) {
	const allPdfFiles = scanForPDFFiles(folderPath);
	const newFiles = allPdfFiles.filter((file) => !processedFiles.includes(file));

	return newFiles;
}

export async function monitorFolderForPDFs(
	folderPath = "./",
	intervalMs = 5000,
	processFileCallback
) {
	let processedFiles = [];

	console.log(`🔍 Starting folder monitoring: ${folderPath}`);
	console.log(`⏱️  Checking every ${intervalMs / 1000} seconds...`);

	const initialFiles = scanForPDFFiles(folderPath);
	console.log(`📁 Found ${initialFiles.length} PDF files in folder`);

	const checkForNewFiles = async () => {
		try {
			const newFiles = checkForNewPDFFiles(folderPath, processedFiles);

			if (newFiles.length > 0) {
				console.log(`\n🆕 Found ${newFiles.length} new PDF files:`);

				for (const pdfFile of newFiles) {
					console.log(`\n📄 Processing: ${pdfFile}`);

					try {
						await processFileCallback(pdfFile);
						processedFiles.push(pdfFile);
						console.log(`✅ Completed processing: ${pdfFile}`);
					} catch (error) {
						console.error(`❌ Error processing ${pdfFile}:`, error.message);
					}
				}
			}
		} catch (error) {
			console.error("❌ Error during monitoring:", error.message);
		}
	};

	await checkForNewFiles();

	setInterval(checkForNewFiles, intervalMs);
}
