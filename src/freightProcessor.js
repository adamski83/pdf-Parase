import fs from "fs";
import { extractShipments } from "./parsers/shipmentParser.js";
import {
	filterNewEntries,
	loadExistingCSV,
	saveToFile,
	shipmentsToCSV,
} from "./utils/csvHandler.js";
import { displayDataInConsole } from "./utils/dataDisplay.js";
import { readPDF } from "./utils/pdfReader.js";

export async function convertFreightToCSV(pdfPath, csvPath, showData = false) {
	try {
		console.log("📄 Loading PDF...");

		const existingData = loadExistingCSV(csvPath);

		const text = await readPDF(pdfPath);

		console.log("🔍 Parsing data...");
		const allShipments = extractShipments(text);

		const newShipments = filterNewEntries(allShipments, existingData);

		if (newShipments.length === 0) {
			console.log(
				"ℹ️  All data already exists in CSV file. No new entries to add."
			);
		} else {
			console.log("📊 Generating CSV...");
			const csvContent = shipmentsToCSV(newShipments);

			const fileExists = fs.existsSync(csvPath);
			saveToFile(csvContent, csvPath, fileExists);
		}

		showProcessingStats(allShipments, newShipments, existingData, csvPath);

		if (showData) {
			console.log("\n📊 DISPLAYING ALL DATA:");
			displayDataInConsole(csvPath);
		}

		return allShipments;
	} catch (error) {
		console.error(`❌ Error: ${error.message}`);
		throw error;
	}
}

function showProcessingStats(
	allShipments,
	newShipments,
	existingData,
	csvPath
) {
	console.log(`\n📦 Processed ${allShipments.length} parts from PDF`);
	console.log(`🆕 Added ${newShipments.length} new entries`);
	console.log(
		`📊 Total in file: ${existingData.length + newShipments.length} entries`
	);
	console.log(`📄 CSV file: ${csvPath}`);
	console.log(`📋 Format: STT_Nr;Part_Number`);
}
