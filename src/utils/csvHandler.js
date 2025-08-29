import fs from "fs";

export function loadExistingCSV(csvPath) {
	if (!fs.existsSync(csvPath)) {
		return [];
	}

	try {
		const content = fs.readFileSync(csvPath, "utf8");
		const lines = content.split("\n").filter((line) => line.trim());

		const dataLines = lines.slice(1);

		const existingData = dataLines
			.map((line) => {
				const [stt, numerCzesci] = line.split(";");
				return { stt: stt?.trim(), numerCzesci: numerCzesci?.trim() };
			})
			.filter((item) => item.stt && item.numerCzesci);

		console.log(`📋 Loaded ${existingData.length} existing entries from CSV`);
		return existingData;
	} catch (error) {
		console.error("❌ Error loading existing CSV:", error.message);
		return [];
	}
}

export function entryExists(shipment, existingData) {
	return existingData.some(
		(existing) =>
			existing.stt === shipment.stt &&
			existing.numerCzesci === shipment.numerCzesci
	);
}

export function filterNewEntries(shipments, existingData) {
	const newEntries = shipments.filter(
		(shipment) => !entryExists(shipment, existingData)
	);

	console.log(`🆕 Found ${newEntries.length} new entries to add`);
	console.log(
		`⏭️  Skipping ${shipments.length - newEntries.length} duplicates`
	);

	return newEntries;
}

export function shipmentsToCSV(shipments) {
	const header = "STT_Nr,Numer_Czesci\n";

	const rows = shipments.map((ship) => {
		return `${ship.stt};${ship.numerCzesci}`;
	});

	return header + rows.join("\n");
}

export function saveToFile(content, fileName, append = false) {
	try {
		if (append && fs.existsSync(fileName)) {
			const dataOnly = content.split("\n").slice(1).join("\n");
			if (dataOnly.trim()) {
				fs.appendFileSync(fileName, "\n" + dataOnly, "utf8");
				console.log(`✅ Appended new data to file: ${fileName}`);
			} else {
				console.log(`ℹ️  No new data to append`);
			}
		} else {
			fs.writeFileSync(fileName, content, "utf8");
			console.log(`✅ Created new file: ${fileName}`);
		}
	} catch (error) {
		console.error(`❌ Error saving file: ${error.message}`);
		throw error;
	}
}
