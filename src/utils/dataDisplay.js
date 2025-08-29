import fs from "fs";

export function displayDataInConsole(csvPath) {
	if (!fs.existsSync(csvPath)) {
		console.log("❌ CSV file does not exist!");
		return;
	}

	try {
		const content = fs.readFileSync(csvPath, "utf8");
		const lines = content.split("\n").filter((line) => line.trim());

		if (lines.length <= 1) {
			console.log("📭 No data in CSV file");
			return;
		}

		const dataLines = lines.slice(1);

		console.log("🎯 FREIGHT DATA VIEWER");
		console.log("=".repeat(50));
		console.log(`📋 TOTAL RECORDS: ${dataLines.length}`);
		console.log("\n🏷️  STT NR\t\t📦 PART NUMBER");
		console.log("-".repeat(60));

		dataLines.forEach((line, index) => {
			const [stt, numerCzesci] = line.split(";");
			if (stt && numerCzesci) {
				console.log(
					`${(index + 1)
						.toString()
						.padStart(3, " ")}. ${stt.trim()}\t${numerCzesci.trim()}`
				);
			}
		});

		displayStatistics(dataLines);
	} catch (error) {
		console.error("❌ Error reading CSV file:", error.message);
	}
}

function displayStatistics(dataLines) {
	const groupedBySTT = {};
	dataLines.forEach((line) => {
		const [stt, numerCzesci] = line.split(";");
		if (stt && numerCzesci) {
			if (!groupedBySTT[stt.trim()]) {
				groupedBySTT[stt.trim()] = [];
			}
			groupedBySTT[stt.trim()].push(numerCzesci.trim());
		}
	});

	console.log("\n" + "=".repeat(50));
	console.log("📈 STATISTICS:");
	console.log(`🎯 Unique STT numbers: ${Object.keys(groupedBySTT).length}`);
	console.log(`📦 Total number of parts: ${dataLines.length}`);

	console.log("\n📊 TOP 10 STT WITH MOST PARTS:");
	console.log("-".repeat(50));
	Object.entries(groupedBySTT)
		.sort((a, b) => b[1].length - a[1].length)
		.slice(0, 10)
		.forEach(([stt, parts], index) => {
			console.log(
				`${(index + 1).toString().padStart(2, " ")}. ${stt}: ${
					parts.length
				} parts`
			);
		});

	console.log("\n📋 ALL STT WITH PART COUNT:");
	console.log("-".repeat(50));
	Object.entries(groupedBySTT)
		.sort((a, b) => a[0].localeCompare(b[0]))
		.forEach(([stt, parts]) => {
			console.log(`   ${stt}: ${parts.length} parts`);
		});
}

export function displayDataForSTT(csvPath, sttNumber) {
	if (!fs.existsSync(csvPath)) {
		console.log("❌ CSV file does not exist!");
		return;
	}

	try {
		const content = fs.readFileSync(csvPath, "utf8");
		const lines = content.split("\n").filter((line) => line.trim());
		const dataLines = lines.slice(1);

		const matchingLines = dataLines.filter((line) => {
			const [stt] = line.split(";");
			return stt && stt.trim() === sttNumber;
		});

		if (matchingLines.length === 0) {
			console.log(`❌ No data found for STT: ${sttNumber}`);
			return;
		}

		console.log(`🔍 DATA FOR STT: ${sttNumber}`);
		console.log("=".repeat(40));
		console.log(`📦 Found ${matchingLines.length} parts:`);
		console.log();

		matchingLines.forEach((line, index) => {
			const [, numerCzesci] = line.split(";");
			console.log(
				`${(index + 1).toString().padStart(2, " ")}. ${numerCzesci.trim()}`
			);
		});
	} catch (error) {
		console.error("❌ Error during search:", error.message);
	}
}
