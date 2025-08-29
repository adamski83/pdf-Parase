export function extractShipments(text) {
	const buchungSections = text.split(/(?=Buchungsnr\.:\d{6}-\d{6})/);

	return buchungSections
		.filter((section) => section.includes("Buchungsnr.:"))
		.map(parseShipment)
		.flat()
		.filter((shipment) => shipment !== null);
}

function parseShipment(section) {
	const buchungMatch = section.match(/Buchungsnr\.:([\d-]+)/);
	if (!buchungMatch) return [];

	const abholdatumMatch = section.match(
		/(\d{2}\.\d{2}\.\d{4})\s+\d{2}:\d{2}\s+-\s+\d{2}:\d{2}/
	);
	const gewichtMatch = section.match(/(\d{1,3},\d{2})\s+kgs/);
	const sttMatch = section.match(/STT Nr\.: ([A-Z0-9]+)/);
	const zeichenMatch = extractZeichen(section);

	const baseData = {
		booking: buchungMatch[1],
		data: abholdatumMatch ? abholdatumMatch[1] : "N/A",
		waga: gewichtMatch ? gewichtMatch[1] : "N/A",
		stt: sttMatch ? sttMatch[1] : "N/A",
	};

	if (!zeichenMatch || zeichenMatch === "N/A") {
		return [
			{
				...baseData,
				numerCzesci: "N/A",
			},
		];
	}

	const numery = parsePartNumbers(zeichenMatch);

	return numery.map((numer) => ({
		...baseData,
		numerCzesci: numer,
	}));
}

function parsePartNumbers(zeichenText) {
	if (zeichenText.includes("/")) {
		const parts = zeichenText
			.split("/")
			.map((part) => part.replace(/\s/g, ""))
			.filter((part) => part && part !== "");

		return parts.length > 0 ? parts : [zeichenText.replace(/\s/g, "")];
	} else {
		return [zeichenText.replace(/\s/g, "")];
	}
}

function extractZeichen(section) {
	const tableLines = section.split("\n");

	for (let i = 0; i < tableLines.length; i++) {
		const line = tableLines[i].trim();
		if (line.includes("Zeichen/Nummern")) {
			const sameLine = line.split("Zeichen/Nummern")[1];
			if (sameLine && sameLine.trim()) {
				const codes = sameLine.replace(/^\s*\d+\s*/, "").trim();
				if (codes && !codes.match(/^\d+$/)) {
					return codes.replace(/\n/g, " ");
				}
			}

			if (i + 1 < tableLines.length) {
				const nextLine = tableLines[i + 1].trim();
				if (
					nextLine &&
					!nextLine.match(/^\d+$/) &&
					!nextLine.includes("cbm") &&
					!nextLine.includes("kgs")
				) {
					return nextLine.replace(/\n/g, " ");
				}
			}
			break;
		}
	}

	const alternativeMatch = section.match(
		/NeinNein\s*([A-Z0-9\/\-\s]+?)(?=\s*\d+\s*0,|$)/
	);
	return alternativeMatch
		? alternativeMatch[1].trim().replace(/\n/g, " ")
		: null;
}
