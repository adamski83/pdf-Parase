import { convertFreightToCSV } from "./src/freightProcessor.js";
import { monitorFolderForPDFs } from "./src/utils/fileMonitor.js";

async function main() {
	console.log("🎯 Freight PDF Folder Monitor");
	console.log("==============================");
	console.log();

	try {
		const folderPath = "./";
		const csvFile = "./freight_data.csv";
		const checkInterval = 5000;

		const processFile = async (pdfFile) => {
			await convertFreightToCSV(pdfFile, csvFile, false);
		};

		await monitorFolderForPDFs(folderPath, checkInterval, processFile);
	} catch (error) {
		console.error("❌ Application terminated with error:", error.message);
		process.exit(1);
	}
}

main();
