import os
import PyPDF2
import pdfplumber
from docx import Document

def read_pdf_pypdf2(file_path):
    """Read PDF using PyPDF2"""
    try:
        with open(file_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            text = []
            for page_num, page in enumerate(pdf_reader.pages, 1):
                page_text = page.extract_text()
                if page_text:
                    text.append(f"\n--- Page {page_num} ---\n{page_text}")
            return '\n'.join(text)
    except Exception as e:
        return f"Error reading with PyPDF2: {str(e)}"

def read_pdf_pdfplumber(file_path):
    """Read PDF using pdfplumber (better for complex layouts)"""
    try:
        text = []
        with pdfplumber.open(file_path) as pdf:
            for page_num, page in enumerate(pdf.pages, 1):
                page_text = page.extract_text()
                if page_text:
                    text.append(f"\n--- Page {page_num} ---\n{page_text}")
        return '\n'.join(text)
    except Exception as e:
        return f"Error reading with pdfplumber: {str(e)}"

def read_docx(file_path):
    """Read Word document"""
    try:
        doc = Document(file_path)
        text = []
        for para in doc.paragraphs:
            if para.text.strip():
                text.append(para.text)
        return '\n'.join(text)
    except Exception as e:
        return f"Error reading DOCX: {str(e)}"

def main():
    workspace_path = r"c:\Projects\BioConvergence"
    
    # Get all PDF and DOCX files
    files = [f for f in os.listdir(workspace_path) 
             if f.endswith(('.pdf', '.docx')) and not f.startswith('~')]
    
    print(f"Found {len(files)} documents to process\n")
    print("=" * 80)
    
    for filename in sorted(files):
        file_path = os.path.join(workspace_path, filename)
        print(f"\n\n{'='*80}")
        print(f"FILE: {filename}")
        print(f"{'='*80}\n")
        
        if filename.endswith('.pdf'):
            # Try pdfplumber first (better for complex layouts)
            content = read_pdf_pdfplumber(file_path)
            if "Error" in content:
                # Fallback to PyPDF2
                print("Trying alternative PDF reader...")
                content = read_pdf_pypdf2(file_path)
        elif filename.endswith('.docx'):
            content = read_docx(file_path)
        
        print(content)
        print(f"\n{'='*80}")
        print(f"END OF: {filename}")
        print(f"{'='*80}\n")

if __name__ == "__main__":
    main()
