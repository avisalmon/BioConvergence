# Bio-Convergence in Israel

An executive summary website exploring the convergence of silicon technologies and biology in Israel's innovation ecosystem.

## Overview

This project presents comprehensive information about bio-convergence technologies, Israeli startups, and silicon manufacturing infrastructure relevant to medical device innovation.

## Features

- **Executive Summary**: Overview of bio-convergence in Israel with embedded video presentation
- **Technologies Tab**: Detailed descriptions of 6 key bio-convergence technologies including:
  - CMOS Biosensors
  - Lab-on-Chip devices
  - Implantable Bioelectronics
  - Wearable Health Sensors
  - Neuromorphic Computing
  - Advanced Packaging

- **Israeli Startups Tab**: Profiles of 7 leading Israeli bio-convergence companies with stage information
- **Si Technologies Tab**: Comprehensive overview of semiconductor manufacturing infrastructure including:
  - Intel Israel (Fab 28, Fab 38)
  - Tower Semiconductor
  - imec Bio-Convergence Hub
  - Israel National Bio-Devices Lab

## Project Structure

```
BioConvergence/
├── website/
│   └── index.html          # Main website (self-contained)
├── requirements.txt         # Python dependencies for document processing
├── read_documents.py        # Script to extract text from PDFs and Word docs
├── research.txt            # Research content
└── text1.txt               # Additional content
```

## Usage

### Viewing the Website

Simply open `website/index.html` in any modern web browser. The website is completely self-contained with inline CSS and JavaScript.

### Document Processing

To extract text from PDF and Word documents:

1. Create a virtual environment:
```powershell
python -m venv env
.\env\Scripts\activate
```

2. Install dependencies:
```powershell
pip install -r requirements.txt
```

3. Run the extraction script:
```powershell
python read_documents.py
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (vanilla)
- **Document Processing**: Python with PyPDF2, pdfplumber, python-docx
- **Design**: Clean, minimalist interface with tabbed navigation

## Key Statistics

- **~80** Israeli bio-convergence startups identified by IIA
- **NIS 113M** invested in National Bio-Devices Lab
- **€3.5B+** imec infrastructure investment
- **600+** medical device companies in Israel
- **$49.8B** global biosensors market by 2030

## Contact & Partners

This project references collaboration opportunities between:
- Intel Israel
- imec (proposed imec.il center)
- Technion Human Health Initiative
- Rambam Health Care Campus
- Israel Innovation Authority (IIA)

## License

This project contains research and educational content. Please respect intellectual property rights when using or sharing this material.

## Contributing

This project is currently maintained as an executive summary resource. For questions or updates, please open an issue.
