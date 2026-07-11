from flask import Flask, request, jsonify
from dotenv import load_dotenv

from google import genai
from pypdf import PdfReader

from mongo import document_chunks

import numpy as np
import tempfile
import requests
import os

load_dotenv()

app = Flask(__name__)

# ----------------------------------
# Configuration
# ----------------------------------

GEMINI_API_KEY = os.getenv(
    "GEMINI_API_KEY"
)

JINA_API_KEY = os.getenv(
    "JINA_API_KEY"
)

# ----------------------------------
# Gemini Client
# ----------------------------------

gemini_client = genai.Client(
    api_key=GEMINI_API_KEY
)

# ----------------------------------
# Jina Embeddings
# ----------------------------------

JINA_MODEL = "jina-embeddings-v3"


def get_embedding(text):

    response = requests.post(
        "https://api.jina.ai/v1/embeddings",
        headers={
            "Authorization":
                f"Bearer {JINA_API_KEY}",
            "Content-Type":
                "application/json",
        },
        json={
            "model": JINA_MODEL,
            "input": [text]
        },
        timeout=60
    )

    response.raise_for_status()

    result = response.json()

    return result["data"][0]["embedding"]


# ----------------------------------
# PDF Extraction
# ----------------------------------

def extract_pdf_text(pdf_path):

    reader = PdfReader(pdf_path)

    pages = []

    for page in reader.pages:

        text = page.extract_text()

        if text:
            pages.append(text)

    return "\n".join(pages)


# ----------------------------------
# Text Splitter
# ----------------------------------

def split_text(
    text,
    chunk_size=1000,
    overlap=200
):

    chunks = []

    start = 0

    while start < len(text):

        end = start + chunk_size

        chunks.append(
            text[start:end]
        )

        start += (
            chunk_size - overlap
        )

    return chunks


# ----------------------------------
# Cosine Similarity
# ----------------------------------

def cosine_similarity(a, b):

    a = np.array(a)
    b = np.array(b)

    return np.dot(a, b) / (
        np.linalg.norm(a)
        * np.linalg.norm(b)
    )


# ----------------------------------
# Retrieve Chunks
# ----------------------------------

def retrieve_chunks(
    company_id,
    question_embedding,
    top_k=5
):

    docs = list(
        document_chunks.find({
            "companyId":
                company_id
        })
    )

    scores = []

    for doc in docs:

        score = cosine_similarity(
            question_embedding,
            doc["embedding"]
        )

        scores.append(
            (score, doc)
        )

    scores.sort(
        key=lambda x: x[0],
        reverse=True
    )

    return [
        item[1]
        for item in scores[:top_k]
    ]


# ----------------------------------
# Home
# ----------------------------------

@app.route("/", methods=["GET"])
def index():

    return jsonify({
        "message":
            "Welcome to the AI Service!"
    })


# ----------------------------------
# Process Document
# ----------------------------------

@app.route(
    "/process-document",
    methods=["POST"]
)
def process_document():

    try:

        data = request.get_json()

        company_id = data["companyId"]
        document_id = data["documentId"]
        file_url = data["fileUrl"]

        response = requests.get(
            file_url,
            timeout=60
        )

        response.raise_for_status()

        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=".pdf"
        ) as temp_file:

            temp_file.write(
                response.content
            )

            pdf_path = temp_file.name

        text = extract_pdf_text(
            pdf_path
        )

        chunks = split_text(
            text,
            chunk_size=1000,
            overlap=200
        )

        document_chunks.delete_many({
            "documentId":
                document_id
        })

        for index, chunk in enumerate(
            chunks
        ):

            embedding = get_embedding(
                chunk
            )

            document_chunks.insert_one({
                "companyId":
                    company_id,
                "documentId":
                    document_id,
                "chunkIndex":
                    index,
                "chunkText":
                    chunk,
                "embedding":
                    embedding
            })

        os.remove(pdf_path)

        return jsonify({
            "success": True,
            "chunks": len(chunks)
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


# ----------------------------------
# Chat
# ----------------------------------

@app.route(
    "/chat",
    methods=["POST"]
)
def chat():

    try:

        data = request.get_json()

        company_id = data["companyId"]

        question = data["question"]

        history = data.get(
            "history",
            []
        )

        history_text = ""

        for message in history:

            role = (
                "User"
                if message["role"] == "user"
                else "Assistant"
            )

            history_text += (
                f"{role}: "
                f"{message['content']}\n"
            )

        question_embedding = (
            get_embedding(
                question
            )
        )

        chunks = retrieve_chunks(
            company_id,
            question_embedding
        )

        context = "\n\n".join(
            chunk["chunkText"]
            for chunk in chunks
        )

        prompt = f"""
You are a company knowledge base assistant.

Use only the provided context.

Format answers in markdown.

Rules:
- Use headings
- Use bullet points
- Use numbered lists
- Use tables when useful
- Be professional

Conversation History:
{history_text}

Context:
{context}

Current Question:
{question}

If the answer is not found
in the context, respond exactly:

I could not find that information in the uploaded documents.
"""

        response = (
            gemini_client
            .models
            .generate_content(
                model=
                "gemini-2.5-flash",
                contents=prompt
            )
        )

        return jsonify({
            "answer":
                response.text
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


# ----------------------------------
# Delete Document
# ----------------------------------

@app.route(
    "/delete-document",
    methods=["POST"]
)
def delete_document():

    try:

        data = request.get_json()

        document_id = data["documentId"]

        result = (
            document_chunks
            .delete_many({
                "documentId":
                    document_id
            })
        )

        return jsonify({
            "success": True,
            "deletedChunks":
                result.deleted_count
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


# ----------------------------------
# Run
# ----------------------------------

if __name__ == "__main__":

    port = int(
        os.environ.get(
            "PORT",
            5001
        )
    )

    app.run(
        host="0.0.0.0",
        port=port,
        debug=True
    )