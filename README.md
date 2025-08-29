# 🚛 Freight PDF Parser

A Node.js application for parsing freight PDF documents and converting them to
CSV format.

## � Prerequisites

Before you start, make sure you have the following installed on your computer:

### 1. Install Node.js

- Go to [nodejs.org](https://nodejs.org/)
- Download the **LTS version** (recommended for most users)
- Run the installer and follow the setup wizard
- Verify installation by opening terminal/command prompt and typing:
  ```bash
  node --version
  npm --version
  ```
  You should see version numbers for both commands.

### 2. Download or Clone this Project

- Download the project files to a folder on your computer
- Or clone using Git: `git clone [repository-url]`

## 🚀 Installation & Setup

### Step 1: Open Terminal/Command Prompt

- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **macOS**: Press `Cmd + Space`, type `terminal`, press Enter
- **Linux**: Press `Ctrl + Alt + T`

### Step 2: Navigate to Project Folder

```bash
cd path/to/your/project/folder
# Example: cd C:\Users\YourName\Desktop\pdf-pars
```

### Step 3: Install Dependencies

```bash
npm install
```

This command will download and install all required packages automatically.

## � Project Structure

```
freight-pdf-parser/
├── src/
│   ├── parsers/
│   │   └── shipmentParser.js     # PDF data parser
│   ├── utils/
│   │   ├── pdfReader.js          # PDF file reader
│   │   ├── csvHandler.js         # CSV file operations
│   │   ├── dataDisplay.js        # Data display utilities
│   │   └── fileMonitor.js        # File monitoring
│   └── freightProcessor.js       # Main processor
├── convert.js                    # App: single file conversion
├── monitor.js                    # App: folder monitoring
├── view.js                       # App: data viewer
├── package.json                  # Project configuration
└── README.md                     # This file
```

## 📖 How to Use

### 1. Convert Single PDF File

Process a specific PDF file and display results:

```bash
npm run convert
# or
node convert.js
```

### 2. Monitor Folder for New PDFs

Monitor folder for new PDF files automatically:

```bash
npm run monitor
# or
node monitor.js
```

### 3. View Processed Data

Display all data from CSV file:

```bash
npm run view
# or
node view.js
```

Display data for specific STT number:

```bash
node view.js DESCI508150126
```

## 📊 Data Format

**Input:** PDF files with freight data  
**Output:** CSV file with format:

```csv
STT_Nr,Part_Number
DESCI508150126;17129347
DESCI508150126;9346
```

## 🏗️ Architecture

### Modules

- **`pdfReader.js`** - PDF file loading and parsing
- **`shipmentParser.js`** - Extract shipment data from text
- **`csvHandler.js`** - CSV file operations (read, write, filter duplicates)
- **`dataDisplay.js`** - Console data display
- **`fileMonitor.js`** - Folder monitoring for new files
- **`freightProcessor.js`** - Main processing logic

### Applications

- **`convert.js`** - Single file mode
- **`monitor.js`** - Continuous monitoring mode
- **`view.js`** - Data viewer

## 🛠️ Features

✅ Parse freight PDF files  
✅ Automatic part number detection and splitting  
✅ Duplicate elimination  
✅ Real-time folder monitoring  
✅ Data display with statistics  
✅ Search by STT number  
✅ Modular architecture

## 📋 Requirements

- Node.js (version 14+)
- npm (comes with Node.js)

## 🐛 Troubleshooting

**Problem:** "Cannot find module" error  
**Solution:** Make sure you're using Node.js 14+ and have `"type": "module"` in
package.json

**Problem:** PDF parsing error  
**Solution:** Check if PDF file is not password protected

**Problem:** "npm is not recognized" error  
**Solution:** Restart your terminal after installing Node.js, or reinstall
Node.js

## 💡 Quick Start Guide

1. **Install Node.js** from [nodejs.org](https://nodejs.org/)
2. **Open terminal** in project folder
3. **Run:** `npm install`
4. **Place your PDF file** in the project folder (name it `list.pdf`)
5. **Run:** `npm run convert`
6. **View results** in `freight_data.csv` file

## 📝 License

ISC
