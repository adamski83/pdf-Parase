import { convertFreightToCSV } from "./src/freightProcessor.js";

async function main() {
	console.log("🎯 Freight PDF to CSV Converter");
	console.log("================================");
	console.log();

	try {
		const pdfFile = "./list.pdf";
		const csvFile = "./freight_data.csv";

		await convertFreightToCSV(pdfFile, csvFile, true);

		console.log("\n✅ Processing completed!");
	} catch (error) {
		console.error("❌ Application terminated with error:", error.message);
		process.exit(1);
	}
}

main();
