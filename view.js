import {
	displayDataForSTT,
	displayDataInConsole,
} from "./src/utils/dataDisplay.js";

function main() {
	console.log("🎯 Freight Data Viewer");
	console.log("=======================");
	console.log();

	const csvFile = "./freight_data.csv";

	const args = process.argv.slice(2);

	if (args.length > 0) {
		const sttNumber = args[0];
		console.log(`🔍 Searching data for STT: ${sttNumber}\n`);
		displayDataForSTT(csvFile, sttNumber);
	} else {
		displayDataInConsole(csvFile);
	}
}

main();
